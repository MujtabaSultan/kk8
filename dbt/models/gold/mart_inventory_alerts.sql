WITH restocks AS (
    SELECT
        sku,
        warehouse_code,
        SUM(restock_qty) AS total_restocked_qty
    FROM {{ ref('stg_supplier_restocks') }}
    GROUP BY sku, warehouse_code
)
SELECT
    p.product_id,
    p.sku,
    p.product_name,
    p.category,
    i.warehouse_code,
    i.stock_qty,
    COALESCE(r.total_restocked_qty, 0) AS recent_restocked_qty,
    CASE WHEN i.stock_qty < 30 THEN true ELSE false END AS low_stock_alert
FROM {{ ref('stg_inventory') }} i
JOIN {{ ref('stg_products') }} p ON i.product_id = p.product_id
LEFT JOIN restocks r
    ON p.sku = r.sku AND i.warehouse_code = r.warehouse_code
