WITH ranked AS (
    SELECT
        product_id,
        sku,
        name AS product_name,
        category,
        price,
        cost,
        ROUND(price - cost, 2) AS gross_margin,
        updated_at,
        ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY updated_at DESC, _ingested_at DESC) AS rn
    FROM {{ source('bronze', 'products') }}
)
SELECT
    product_id,
    sku,
    product_name,
    category,
    price,
    cost,
    gross_margin,
    updated_at
FROM ranked
WHERE rn = 1
