INSERT INTO roles (role_name, description)
VALUES
('Admin', 'System Administrator'),
('Employee', 'Regular Employee')
ON CONFLICT (role_name) DO NOTHING;