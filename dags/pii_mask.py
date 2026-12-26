import os
import httpx
import trino

ANALYZER_URL = os.environ.get(
    "PRESIDIO_ANALYZER_URL",
    "http://presidio-analyzer.security.svc.cluster.local:3000",
)
ANONYMIZER_URL = os.environ.get(
    "PRESIDIO_ANONYMIZER_URL",
    "http://presidio-anonymizer.security.svc.cluster.local:3000",
)

CUSTOMERS_ANONYMIZERS = {
    "PERSON": {"type": "mask", "masking_char": "*", "chars_to_mask": 8, "from_end": False},
    "EMAIL_ADDRESS": {"type": "replace", "new_value": "<EMAIL_MASKED>"},
    "PHONE_NUMBER": {"type": "mask", "masking_char": "*", "chars_to_mask": 7, "from_end": False},
    "LOCATION": {"type": "replace", "new_value": "<ADDRESS_MASKED>"},
    "DEFAULT": {"type": "replace", "new_value": "<PII_MASKED>"},
}


def get_trino_conn():
    return trino.dbapi.connect(
        host=os.environ.get("TRINO_HOST", "trino.serving.svc.cluster.local"),
        port=int(os.environ.get("TRINO_PORT", "8080")),
        user=os.environ.get("TRINO_USER", "presidio-masker"),
        catalog="iceberg",
        schema="silver",
    )


RESTRICTED_PII_ENTITIES = {"CREDIT_CARD", "US_SSN", "IBAN_CODE", "CRYPTO"}
_already_quarantined: set[tuple[str, str]] = set()


def ensure_quarantine_table(cur):
    cur.execute("CREATE SCHEMA IF NOT EXISTS iceberg.quarantine")
    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.quarantine.pii_and_quality_errors (
            table_name VARCHAR,
            record_id VARCHAR,
            raw_payload VARCHAR,
            error_reason VARCHAR,
            _quarantined_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)
    cur.execute("SELECT table_name, record_id FROM iceberg.quarantine.pii_and_quality_errors")
    _already_quarantined.clear()
    _already_quarantined.update((r[0], str(r[1])) for r in cur.fetchall())


def quarantine_record(cur, table_name: str, record_id: str, raw_payload: str, error_reason: str):
    key = (table_name, str(record_id))
    if key in _already_quarantined:
        return
    cur.execute(
        "INSERT INTO iceberg.quarantine.pii_and_quality_errors VALUES (?, ?, ?, ?, current_timestamp)",
        (table_name, str(record_id), raw_payload[:2000], error_reason),
    )
    _already_quarantined.add(key)


def presidio_analyze(client: httpx.Client, text: str, entities: list[str] | None = None) -> list[dict]:
    if not text:
        return []
    payload = {"text": text, "language": "en"}
    if entities:
        payload["entities"] = entities
    analyze_resp = client.post(f"{ANALYZER_URL}/analyze", json=payload)
    analyze_resp.raise_for_status()
    return analyze_resp.json()


def presidio_mask_text(client: httpx.Client, text: str, entities: list[str] | None = None) -> str:
    results = presidio_analyze(client, text, entities)
    if not results:
        return text

    anon_resp = client.post(
        f"{ANONYMIZER_URL}/anonymize",
        json={
            "text": text,
            "analyzer_results": results,
            "anonymizers": CUSTOMERS_ANONYMIZERS,
        },
    )
    anon_resp.raise_for_status()
    return anon_resp.json()["text"]


def mask_customers(cur, client: httpx.Client):
    cur.execute("CREATE SCHEMA IF NOT EXISTS iceberg.silver")
    cur.execute("DROP TABLE IF EXISTS iceberg.silver.customers_masked")
    cur.execute("""
        CREATE TABLE iceberg.silver.customers_masked (
            customer_id INTEGER,
            full_name_masked VARCHAR,
            email_masked VARCHAR,
            phone_masked VARCHAR,
            address_masked VARCHAR,
            city VARCHAR,
            country VARCHAR,
            tier VARCHAR,
            created_at TIMESTAMP(6) WITH TIME ZONE,
            updated_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        WITH ranked AS (
            SELECT
                customer_id, full_name, email, phone, address, city, country, tier, created_at, updated_at,
                ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC, _ingested_at DESC) AS rn
            FROM iceberg.bronze.customers
        )
        SELECT customer_id, full_name, email, phone, address, city, country, tier, created_at, updated_at
        FROM ranked
        WHERE rn = 1
    """)
    rows = cur.fetchall()

    for (cid, full_name, email, phone, address, city, country, tier, created_at, updated_at) in rows:
        cur.execute(
            "INSERT INTO iceberg.silver.customers_masked VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (
                cid,
                presidio_mask_text(client, full_name, ["PERSON"]),
                presidio_mask_text(client, email, ["EMAIL_ADDRESS"]),
                presidio_mask_text(client, phone, ["PHONE_NUMBER"]),
                presidio_mask_text(client, address, ["LOCATION", "PERSON"]),
                city,
                country,
                tier,
                created_at,
                updated_at,
            ),
        )
    print(f"[Presidio] Masked {len(rows)} customer records into iceberg.silver.customers_masked")


def mask_returns(cur, client: httpx.Client):
    cur.execute("DROP TABLE IF EXISTS iceberg.silver.returns_masked")
    cur.execute("""
        CREATE TABLE iceberg.silver.returns_masked (
            return_id VARCHAR,
            order_id INTEGER,
            reason_masked VARCHAR,
            refund_amount DOUBLE,
            reported_at VARCHAR,
            _source_file VARCHAR
        )
    """)

    cur.execute("""
        WITH ranked AS (
            SELECT
                return_id, order_id, reason, refund_amount, reported_at, _source_file,
                ROW_NUMBER() OVER (PARTITION BY return_id ORDER BY _ingested_at DESC) AS rn
            FROM iceberg.bronze.returns
        )
        SELECT return_id, order_id, reason, refund_amount, reported_at, _source_file
        FROM ranked
        WHERE rn = 1
    """)
    rows = cur.fetchall()

    quarantined = 0
    for (return_id, order_id, reason, refund_amount, reported_at, source_file) in rows:
        try:
            findings = presidio_analyze(client, reason)
            restricted = {f["entity_type"] for f in findings} & RESTRICTED_PII_ENTITIES
            if restricted:
                quarantine_record(
                    cur,
                    "bronze.returns",
                    return_id,
                    reason or "",
                    f"restricted_pii_detected:{','.join(sorted(restricted))}",
                )
                quarantined += 1
                continue

            cur.execute(
                "INSERT INTO iceberg.silver.returns_masked VALUES (?, ?, ?, ?, ?, ?)",
                (
                    return_id,
                    order_id,
                    presidio_mask_text(client, reason),
                    refund_amount,
                    reported_at,
                    source_file,
                ),
            )
        except Exception as exc:
            quarantine_record(cur, "bronze.returns", return_id, reason or "", f"presidio_error:{exc}")
            quarantined += 1
    print(f"[Presidio] Scrubbed PII from {len(rows) - quarantined} return records (quarantined={quarantined})")


def quarantine_invalid_orders(cur):
    cur.execute("""
        WITH ranked AS (
            SELECT
                order_id, status, total_amount,
                ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC, _ingested_at DESC) AS rn
            FROM iceberg.bronze.orders
        )
        SELECT order_id, status, total_amount
        FROM ranked
        WHERE rn = 1
          AND (total_amount <= 0 OR status NOT IN ('pending', 'paid', 'shipped', 'cancelled'))
    """)
    bad_orders = cur.fetchall()
    for order_id, status, total_amount in bad_orders:
        quarantine_record(
            cur,
            "bronze.orders",
            str(order_id),
            f"status={status},total_amount={total_amount}",
            "invalid_order_business_rule",
        )
    if bad_orders:
        print(f"[Quarantine] Quarantined {len(bad_orders)} invalid order(s)")


def main():
    with get_trino_conn() as conn:
        cur = conn.cursor()
        ensure_quarantine_table(cur)
        with httpx.Client(timeout=30.0) as client:
            mask_customers(cur, client)
            mask_returns(cur, client)
        quarantine_invalid_orders(cur)


if __name__ == "__main__":
    main()
