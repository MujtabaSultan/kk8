WITH ranked AS (
    SELECT
        product_id,
        warehouse_code,
        stock_qty,
        updated_at,
        ROW_NUMBER() OVER (PARTITION BY product_id, warehouse_code ORDER BY updated_at DESC, _ingested_at DESC) AS rn
    FROM {{ source('bronze', 'inventory') }}
)
SELECT
    product_id,
    warehouse_code,
    stock_qty,
    updated_at
FROM ranked
WHERE rn = 1
