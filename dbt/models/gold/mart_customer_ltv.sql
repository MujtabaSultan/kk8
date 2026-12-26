SELECT
    c.customer_id,
    c.full_name_masked,
    c.city,
    c.country,
    c.tier,
    COUNT(DISTINCT o.order_id) AS total_orders,
    ROUND(COALESCE(SUM(o.total_amount_usd), 0.0), 2) AS lifetime_spend_usd,
    MAX(o.order_date) AS last_order_at
FROM {{ source('silver_masked', 'customers_masked') }} c
LEFT JOIN {{ ref('stg_orders') }} o ON c.customer_id = o.customer_id
GROUP BY
    c.customer_id,
    c.full_name_masked,
    c.city,
    c.country,
    c.tier
