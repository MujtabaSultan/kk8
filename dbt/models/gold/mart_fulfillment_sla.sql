SELECT
    carrier,
    COUNT(*) AS total_shipments,
    SUM(CASE WHEN shipment_status = 'delivered' THEN 1 ELSE 0 END) AS delivered_count,
    SUM(CASE WHEN shipment_status = 'in_transit' THEN 1 ELSE 0 END) AS in_transit_count,
    SUM(CASE WHEN shipment_status = 'label_created' THEN 1 ELSE 0 END) AS label_created_count,
    ROUND(AVG(shipping_cost), 2) AS avg_shipping_cost_usd
FROM {{ ref('stg_shipments') }}
GROUP BY carrier
