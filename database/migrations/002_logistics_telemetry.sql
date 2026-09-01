-- Migration 002: Logistics Telemetry Stream
-- Applied: 2026-09-01

CREATE TABLE IF NOT EXISTS telemetry_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number VARCHAR(50) NOT NULL,
    alert_level VARCHAR(20) NOT NULL,
    trigger_reason VARCHAR(255) NOT NULL,
    threshold_exceeded VARCHAR(100),
    resolved BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO schema_migrations (version) VALUES ('002_logistics_telemetry') ON CONFLICT DO NOTHING;
