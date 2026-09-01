-- ==============================================================================
-- DOUBLE 11 GLOBAL COMMERCE & LOGISTICS ECOSYSTEM SCHEMA
-- Enterprise PostgreSQL 16+ Schema with Partitioning & Geospatial Indexes
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- ------------------------------------------------------------------------------
-- 1. USERS & RBAC ROLES
-- ------------------------------------------------------------------------------
CREATE TYPE user_role AS ENUM ('EXECUTIVE', 'LOGISTICS_DIRECTOR', 'MERCHANT', 'CONSUMER', 'DEVELOPER');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role user_role DEFAULT 'CONSUMER',
    phone_number VARCHAR(50),
    country_code VARCHAR(10),
    is_vip BOOLEAN DEFAULT false,
    vip_tier VARCHAR(20) DEFAULT 'STANDARD',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ------------------------------------------------------------------------------
-- 2. PRODUCTS & INVENTORY
-- ------------------------------------------------------------------------------
CREATE TYPE product_category AS ENUM (
    'ELECTRONICS', 'COMPUTING', 'SMART_HOME', 'WEARABLES', 'FASHION', 'LUXURY'
);

CREATE TABLE products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    chinese_name VARCHAR(255),
    category product_category NOT NULL,
    tag VARCHAR(50),
    price DECIMAL(12, 2) NOT NULL,
    original_price DECIMAL(12, 2) NOT NULL,
    discount_percentage INT DEFAULT 0,
    stock INT NOT NULL DEFAULT 0,
    total_stock INT NOT NULL DEFAULT 0,
    sold_count INT NOT NULL DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 5.0,
    reviews_count INT DEFAULT 0,
    image_url TEXT NOT NULL,
    description TEXT,
    specs JSONB DEFAULT '{}'::jsonb,
    is_flash_deal BOOLEAN DEFAULT false,
    flash_sale_ends_at TIMESTAMP WITH TIME ZONE,
    origin_warehouse VARCHAR(100) NOT NULL,
    fast_shipping BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_flash_deal ON products(is_flash_deal);

-- ------------------------------------------------------------------------------
-- 3. ORDERS & ORDER ITEMS
-- ------------------------------------------------------------------------------
CREATE TYPE order_status AS ENUM (
    'PENDING', 'PAID', 'PROCESSING', 'DISPATCHED', 'IN_TRANSIT', 
    'CUSTOMS_CLEARED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'
);

CREATE TABLE orders (
    id VARCHAR(50) PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id),
    customer_name VARCHAR(150) NOT NULL,
    customer_city VARCHAR(100) NOT NULL,
    customer_country VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 6),
    longitude DECIMAL(10, 6),
    subtotal DECIMAL(12, 2) NOT NULL,
    discount DECIMAL(12, 2) DEFAULT 0.00,
    total DECIMAL(12, 2) NOT NULL,
    status order_status DEFAULT 'PENDING',
    tracking_number VARCHAR(50) UNIQUE,
    origin_hub VARCHAR(100),
    destination_hub VARCHAR(100),
    carrier VARCHAR(100),
    priority VARCHAR(50) DEFAULT 'EXPEDITED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_tracking ON orders(tracking_number);

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id VARCHAR(50) REFERENCES orders(id) ON DELETE CASCADE,
    product_id VARCHAR(50) REFERENCES products(id),
    product_name VARCHAR(255) NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    quantity INT NOT NULL,
    total_price DECIMAL(12, 2) NOT NULL
);

CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- ------------------------------------------------------------------------------
-- 4. LOGISTICS HUBS & SPOKES
-- ------------------------------------------------------------------------------
CREATE TABLE logistics_hubs (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    capacity_utilization DECIMAL(5, 2) DEFAULT 0.0,
    packages_in_hub BIGINT DEFAULT 0,
    inbound_per_hour INT DEFAULT 0,
    outbound_per_hour INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'OPTIMAL',
    active_aircrafts INT DEFAULT 0,
    active_trucks INT DEFAULT 0,
    autonomous_drones INT DEFAULT 0,
    automation_level VARCHAR(100),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- 5. SHIPMENT TELEMETRY & WAYPOINTS
-- ------------------------------------------------------------------------------
CREATE TABLE shipment_telemetry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number VARCHAR(50) NOT NULL,
    latitude DECIMAL(10, 6) NOT NULL,
    longitude DECIMAL(10, 6) NOT NULL,
    altitude_meters DECIMAL(8, 2),
    speed_kmh DECIMAL(8, 2),
    temperature_celsius DECIMAL(5, 2),
    humidity_percentage DECIMAL(5, 2),
    battery_level INT,
    g_force DECIMAL(4, 2),
    carrier_type VARCHAR(50),
    carrier_id VARCHAR(100),
    event_description TEXT,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_telemetry_tracking ON shipment_telemetry(tracking_number, recorded_at DESC);

-- ------------------------------------------------------------------------------
-- 6. FLASH SALE REDIS LOCK TOKENS & COUPONS
-- ------------------------------------------------------------------------------
CREATE TABLE coupons (
    code VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    discount_amount DECIMAL(10, 2) NOT NULL,
    minimum_spend DECIMAL(10, 2) NOT NULL,
    category_limit VARCHAR(50),
    total_redemptions INT DEFAULT 0,
    max_redemptions INT DEFAULT 100000,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT true
);

-- ------------------------------------------------------------------------------
-- 7. AUDIT LOGS
-- ------------------------------------------------------------------------------
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(100) NOT NULL,
    resource_id VARCHAR(100),
    ip_address VARCHAR(50),
    edge_colo VARCHAR(10),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
