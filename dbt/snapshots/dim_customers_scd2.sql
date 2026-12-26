{% snapshot dim_customers_scd2 %}

{{
  config(
    target_schema='silver',
    unique_key='customer_id',
    strategy='timestamp',
    updated_at='updated_at',
  )
}}

SELECT
    customer_id,
    full_name_masked,
    email_masked,
    phone_masked,
    address_masked,
    city,
    country,
    tier,
    created_at,
    updated_at
FROM {{ source('silver_masked', 'customers_masked') }}

{% endsnapshot %}
