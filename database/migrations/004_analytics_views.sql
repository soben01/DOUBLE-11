-- Migration 004: Materialized Views for Real-Time BI Aggregations
-- Applied: 2026-09-01

CREATE MATERIALIZED VIEW IF NOT EXISTS mv_hourly_gmv_summary AS
SELECT
    DATE_TRUNC('hour', created_at) AS hour_bucket,
    COUNT(id) AS total_orders,
    SUM(total) AS total_gmv,
    AVG(total) AS avg_order_value,
    COUNT(DISTINCT customer_country) AS active_countries
FROM orders
GROUP BY DATE_TRUNC('hour', created_at);

CREATE UNIQUE INDEX idx_mv_hourly_gmv ON mv_hourly_gmv_summary(hour_bucket);

INSERT INTO schema_migrations (version) VALUES ('004_analytics_views') ON CONFLICT DO NOTHING;
