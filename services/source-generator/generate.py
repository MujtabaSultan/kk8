import csv
import io
import json
import os
import random
from datetime import datetime, timezone

import boto3
import psycopg
from faker import Faker

fake = Faker()

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS customers (
    customer_id SERIAL PRIMARY KEY,
    full_name   VARCHAR(120) NOT NULL,
    email       VARCHAR(160) NOT NULL,
    phone       VARCHAR(40)  NOT NULL,
    address     VARCHAR(250) NOT NULL,
    city        VARCHAR(80)  NOT NULL,
    country     VARCHAR(60)  NOT NULL,
    tier        VARCHAR(20)  NOT NULL DEFAULT 'standard',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
    product_id  SERIAL PRIMARY KEY,
    sku         VARCHAR(40)  UNIQUE NOT NULL,
    name        VARCHAR(120) NOT NULL,
    category    VARCHAR(60)  NOT NULL,
    price       NUMERIC(10,2) NOT NULL,
    cost        NUMERIC(10,2) NOT NULL,
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inventory (
    product_id     INT NOT NULL REFERENCES products(product_id),
    warehouse_code VARCHAR(20) NOT NULL,
    stock_qty      INT NOT NULL,
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (product_id, warehouse_code)
);

CREATE TABLE IF NOT EXISTS orders (
    order_id     SERIAL PRIMARY KEY,
    customer_id  INT NOT NULL REFERENCES customers(customer_id),
    status       VARCHAR(20) NOT NULL,
    total_amount NUMERIC(10,2) NOT NULL,
    currency     VARCHAR(3) NOT NULL DEFAULT 'USD',
    order_date   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
    item_id    SERIAL PRIMARY KEY,
    order_id   INT NOT NULL REFERENCES orders(order_id),
    product_id INT NOT NULL REFERENCES products(product_id),
    quantity   INT NOT NULL,
    unit_price NUMERIC(10,2) NOT NULL
);
"""

CATEGORIES = ["Electronics", "Apparel", "Home & Kitchen", "Fitness", "Accessories"]
WAREHOUSES = ["US-EAST", "US-WEST", "EU-CENTRAL"]
TIERS = ["standard", "silver", "gold", "vip"]


def get_pg_conn():
    return psycopg.connect(
        host=os.environ["PGHOST"],
        port=int(os.environ.get("PGPORT", "5432")),
        dbname=os.environ.get("PGDATABASE", "oltp"),
        user=os.environ["PGUSER"],
        password=os.environ["PGPASSWORD"],
    )


def get_s3_client():
    return boto3.client(
        "s3",
        endpoint_url=os.environ["S3_ENDPOINT"],
        aws_access_key_id=os.environ["AWS_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["AWS_SECRET_ACCESS_KEY"],
        region_name=os.environ.get("AWS_REGION", "us-east-1"),
    )


def seed_products_and_inventory(cur):
    cur.execute("SELECT COUNT(*) FROM products")
    if cur.fetchone()[0] > 0:
        return

    for i in range(1, 26):
        price = round(random.uniform(15.0, 299.0), 2)
        cost = round(price * random.uniform(0.35, 0.65), 2)
        cur.execute(
            """
            INSERT INTO products (sku, name, category, price, cost)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING product_id
            """,
            (
                f"SKU-{1000 + i}",
                f"{fake.word().title()} {random.choice(['Pro', 'Lite', 'Max', 'Classic', 'Plus'])}",
                random.choice(CATEGORIES),
                price,
                cost,
            ),
        )
        product_id = cur.fetchone()[0]
        for wh in WAREHOUSES:
            cur.execute(
                """
                INSERT INTO inventory (product_id, warehouse_code, stock_qty)
                VALUES (%s, %s, %s)
                """,
                (product_id, wh, random.randint(10, 250)),
            )


def generate_oltp_delta(cur):
    cur.execute("SELECT COUNT(*) FROM customers")
    existing_customers = cur.fetchone()[0]

    new_cust_count = 20 if existing_customers == 0 else 5
    new_order_count = 40 if existing_customers == 0 else 15

    for _ in range(new_cust_count):
        cur.execute(
            """
            INSERT INTO customers (full_name, email, phone, address, city, country, tier)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (
                fake.name(),
                fake.email(),
                fake.phone_number(),
                fake.street_address(),
                fake.city(),
                fake.country_code(),
                random.choices(TIERS, weights=[60, 20, 15, 5])[0],
            ),
        )

    cur.execute("SELECT customer_id FROM customers")
    customer_ids = [r[0] for r in cur.fetchall()]

    cur.execute("SELECT product_id, price FROM products")
    products = cur.fetchall()

    for _ in range(new_order_count):
        cust_id = random.choice(customer_ids)
        chosen = random.sample(products, k=random.randint(1, 4))
        items = []
        total = 0.0
        for prod_id, price in chosen:
            qty = random.randint(1, 3)
            total += float(price) * qty
            items.append((prod_id, qty, float(price)))

        cur.execute(
            """
            INSERT INTO orders (customer_id, status, total_amount, currency)
            VALUES (%s, %s, %s, %s)
            RETURNING order_id
            """,
            (
                cust_id,
                random.choice(["pending", "paid", "paid", "shipped"]),
                round(total, 2),
                random.choice(["USD", "USD", "USD", "EUR", "GBP"]),
            ),
        )
        order_id = cur.fetchone()[0]
        for prod_id, qty, unit_price in items:
            cur.execute(
                """
                INSERT INTO order_items (order_id, product_id, quantity, unit_price)
                VALUES (%s, %s, %s, %s)
                """,
                (order_id, prod_id, qty, unit_price),
            )

    # Mutate a few existing orders to exercise incremental updated_at captures
    cur.execute(
        """
        UPDATE orders
        SET status = CASE WHEN status = 'pending' THEN 'paid' ELSE 'shipped' END,
            updated_at = NOW()
        WHERE order_id IN (
            SELECT order_id FROM orders
            WHERE status IN ('pending', 'paid')
            ORDER BY random()
            LIMIT 5
        )
        """
    )
    return new_cust_count, new_order_count


def drop_landing_files(cur, s3):
    ts = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
    bucket = os.environ.get("LANDING_BUCKET", "landing")

    # 1. Supplier restock CSV
    cur.execute("SELECT sku FROM products ORDER BY random() LIMIT 8")
    skus = [r[0] for r in cur.fetchall()]
    csv_buf = io.StringIO()
    writer = csv.writer(csv_buf)
    writer.writerow(["sku", "warehouse_code", "restock_qty", "unit_cost", "received_at"])
    for sku in skus:
        writer.writerow([
            sku,
            random.choice(WAREHOUSES),
            random.randint(20, 150),
            round(random.uniform(8.0, 120.0), 2),
            datetime.now(timezone.utc).isoformat(),
        ])

    restock_key = f"supplier_restocks/restock_{ts}.csv"
    s3.put_object(Bucket=bucket, Key=restock_key, Body=csv_buf.getvalue().encode("utf-8"))

    # 2. Customer returns JSON (includes occasional PII in free-text reason for Presidio)
    cur.execute(
        """
        SELECT o.order_id, c.email, c.phone
        FROM orders o
        JOIN customers c ON o.customer_id = c.customer_id
        ORDER BY random()
        LIMIT 6
        """
    )
    returns = []
    for order_id, email, phone in cur.fetchall():
        reason = random.choice([
            "Item arrived damaged",
            "Wrong size ordered",
            f"Defective unit, please contact me at {email} for replacement",
            f"Customer called from {phone} requesting full refund",
            "Changed mind before opening",
        ])
        returns.append({
            "return_id": fake.uuid4(),
            "order_id": order_id,
            "reason": reason,
            "refund_amount": round(random.uniform(15.0, 200.0), 2),
            "reported_at": datetime.now(timezone.utc).isoformat(),
        })

    returns_key = f"returns/returns_{ts}.json"
    s3.put_object(
        Bucket=bucket,
        Key=returns_key,
        Body="\n".join(json.dumps(r) for r in returns).encode("utf-8"),
    )
    return restock_key, returns_key


def main():
    with get_pg_conn() as conn:
        with conn.cursor() as cur:
            cur.execute(SCHEMA_SQL)
            seed_products_and_inventory(cur)
            new_c, new_o = generate_oltp_delta(cur)
            s3 = get_s3_client()
            restock_key, returns_key = drop_landing_files(cur, s3)
        conn.commit()
    print(f"Seeded/updated OLTP (+{new_c} customers, +{new_o} orders) and dropped {restock_key}, {returns_key}")


if __name__ == "__main__":
    main()
