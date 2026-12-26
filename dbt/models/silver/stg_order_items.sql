{{
  config(
    materialized='incremental',
    unique_key='item_id',
    incremental_strategy='merge'
  )
}}

WITH ranked AS (
    SELECT
        item_id,
        order_id,
        product_id,
        quantity,
        unit_price,
        ROUND(quantity * unit_price, 2) AS line_total,
        ROW_NUMBER() OVER (PARTITION BY item_id ORDER BY _ingested_at DESC) AS rn
    FROM {{ source('bronze', 'order_items') }}
    {% if is_incremental() %}
    WHERE item_id > (SELECT COALESCE(MAX(item_id), 0) FROM {{ this }})
    {% endif %}
)
SELECT
    item_id,
    order_id,
    product_id,
    quantity,
    unit_price,
    line_total
FROM ranked
WHERE rn = 1
