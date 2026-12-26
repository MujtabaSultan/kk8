import hashlib
import os
from datetime import datetime, timedelta, timezone

import psycopg
from fastapi import FastAPI, Query

app = FastAPI(title="Mock Shipping & FX API", version="1.0.0")

CARRIERS = ["UPS", "FedEx", "DHL", "USPS"]


def get_pg_conn():
    return psycopg.connect(
        host=os.environ["PGHOST"],
        port=int(os.environ.get("PGPORT", "5432")),
        dbname=os.environ.get("PGDATABASE", "oltp"),
        user=os.environ["PGUSER"],
        password=os.environ["PGPASSWORD"],
    )


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/v1/exchange-rates")
def exchange_rates():
    return {
        "base": "USD",
        "as_of": datetime.now(timezone.utc).date().isoformat(),
        "rates": {
            "USD": 1.0,
            "EUR": 0.92,
            "GBP": 0.79,
        },
    }


@app.get("/v1/shipments")
def list_shipments(
    page: int = Query(1, ge=1),
    limit: int = Query(25, ge=1, le=100),
):
    offset = (page - 1) * limit
    with get_pg_conn() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT COUNT(*) FROM orders")
            total = cur.fetchone()[0]
            cur.execute(
                """
                SELECT order_id, status, order_date, updated_at
                FROM orders
                ORDER BY order_id
                LIMIT %s OFFSET %s
                """,
                (limit, offset),
            )
            rows = cur.fetchall()

    items = []
    for order_id, status, order_date, updated_at in rows:
        carrier = CARRIERS[order_id % len(CARRIERS)]
        tracking_hash = hashlib.md5(f"trk-{order_id}".encode()).hexdigest()[:10].upper()
        ship_status = "delivered" if status == "shipped" else ("in_transit" if status == "paid" else "label_created")
        items.append({
            "tracking_id": f"{carrier}-{tracking_hash}",
            "order_id": order_id,
            "carrier": carrier,
            "shipment_status": ship_status,
            "shipping_cost": round(5.50 + (order_id % 12) * 1.25, 2),
            "estimated_delivery": (order_date + timedelta(days=3 + (order_id % 4))).date().isoformat(),
            "updated_at": updated_at.isoformat(),
        })

    return {
        "page": page,
        "limit": limit,
        "total": total,
        "has_next": offset + len(items) < total,
        "data": items,
    }
