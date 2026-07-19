CREATE TABLE IF NOT EXISTS departments (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    department_name VARCHAR(100) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);