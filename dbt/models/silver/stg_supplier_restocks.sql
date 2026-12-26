SELECT
    sku,
    warehouse_code,
    restock_qty,
    unit_cost,
    received_at,
    _source_file
FROM {{ source('bronze', 'supplier_restocks') }}
