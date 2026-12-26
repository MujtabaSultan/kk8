{{
  config(
    materialized='incremental',
    unique_key='order_id',
    incremental_strategy='merge'
  )
}}

WITH latest_fx AS (
    SELECT
        target_currency,
        rate,
        ROW_NUMBER() OVER (PARTITION BY target_currency ORDER BY _ingested_at DESC) AS rn
    FROM {{ source('bronze', 'exchange_rates') }}
),
fx AS (
    SELECT target_currency, rate FROM latest_fx WHERE rn = 1
),
ranked_orders AS (
    SELECT
        order_id,
        customer_id,
        status,
        total_amount,
        currency,
        order_date,
        updated_at,
        ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC, _ingested_at DESC) AS rn
    FROM {{ source('bronze', 'orders') }}
    {% if is_incremental() %}
    WHERE updated_at > (SELECT COALESCE(MAX(updated_at), TIMESTAMP '1970-01-01 00:00:00 UTC') FROM {{ this }})
    {% endif %}
)
SELECT
    o.order_id,
    o.customer_id,
    o.status,
    o.total_amount,
    o.currency,
    ROUND(o.total_amount / COALESCE(fx.rate, 1.0), 2) AS total_amount_usd,
    CAST(o.order_date AS DATE) AS order_day,
    o.order_date,
    o.updated_at
FROM ranked_orders o
LEFT JOIN fx ON o.currency = fx.target_currency
WHERE o.rn = 1
  AND o.total_amount > 0
  AND o.status IN ('pending', 'paid', 'shipped', 'cancelled')
