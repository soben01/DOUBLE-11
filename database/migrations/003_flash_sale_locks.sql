-- Migration 003: Flash Sale Distributed Locks
-- Applied: 2026-09-01

CREATE TABLE IF NOT EXISTS flash_sale_locks (
    lock_token VARCHAR(100) PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL,
    user_id UUID,
    quantity INT NOT NULL DEFAULT 1,
    status VARCHAR(30) DEFAULT 'ACQUIRED',
    acquired_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE INDEX idx_flash_locks_expiry ON flash_sale_locks(expires_at);

INSERT INTO schema_migrations (version) VALUES ('003_flash_sale_locks') ON CONFLICT DO NOTHING;
