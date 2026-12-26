WITH ranked AS (
    SELECT
        tracking_id,
        order_id,
        carrier,
        shipment_status,
        shipping_cost,
        estimated_delivery,
        updated_at,
        ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY _ingested_at DESC) AS rn
    FROM {{ source('bronze', 'shipments') }}
)
SELECT
    tracking_id,
    order_id,
    carrier,
    shipment_status,
    shipping_cost,
    estimated_delivery,
    updated_at
FROM ranked
WHERE rn = 1
