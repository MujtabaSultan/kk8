WITH returns_by_order AS (
    SELECT
        order_id,
        SUM(refund_amount) AS refund_amount
    FROM {{ source('silver_masked', 'returns_masked') }}
    GROUP BY order_id
)
SELECT
    o.order_day,
    COUNT(DISTINCT o.order_id) AS total_orders,
    ROUND(SUM(o.total_amount_usd), 2) AS gross_revenue_usd,
    ROUND(AVG(o.total_amount_usd), 2) AS avg_order_value_usd,
    ROUND(COALESCE(SUM(r.refund_amount), 0.0), 2) AS total_refunds_usd,
    ROUND(SUM(o.total_amount_usd) - COALESCE(SUM(r.refund_amount), 0.0), 2) AS net_revenue_usd
FROM {{ ref('stg_orders') }} o
LEFT JOIN returns_by_order r ON o.order_id = r.order_id
GROUP BY o.order_day
ORDER BY o.order_day
