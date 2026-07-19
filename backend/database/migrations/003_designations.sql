CREATE TABLE IF NOT EXISTS designations (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    designation_name VARCHAR(100) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);