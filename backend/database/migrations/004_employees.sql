-- ==========================================
-- APDCL CONNECT
-- Migration 004 : Employees Table
-- ==========================================

CREATE TABLE IF NOT EXISTS employees (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    employee_code VARCHAR(20) UNIQUE NOT NULL,

    full_name VARCHAR(150) NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,

    phone VARCHAR(20),

    department_id UUID NOT NULL,

    designation_id UUID NOT NULL,

    role_id UUID NOT NULL,

    password_hash TEXT NOT NULL,

    profile_image TEXT,

    status VARCHAR(20) DEFAULT 'ACTIVE'
    CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED')),

    last_login TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    created_by UUID,

    CONSTRAINT fk_department
        FOREIGN KEY (department_id)
        REFERENCES departments(id),

    CONSTRAINT fk_designation
        FOREIGN KEY (designation_id)
        REFERENCES designations(id),

    CONSTRAINT fk_role
        FOREIGN KEY (role_id)
        REFERENCES roles(id),
    
    CONSTRAINT fk_created_by
        FOREIGN KEY (created_by)
        REFERENCES employees(id)

);