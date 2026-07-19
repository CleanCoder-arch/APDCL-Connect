-- Departments

INSERT INTO departments (department_name)
VALUES
('IT'),
('HR'),
('Finance'),
('Transmission'),
('Distribution'),
('Customer Service')
ON CONFLICT (department_name) DO NOTHING;


-- Designations

INSERT INTO designations (designation_name)
VALUES
('Junior Engineer'),
('Assistant Engineer'),
('Executive Engineer'),
('Manager'),
('Chief Engineer')
ON CONFLICT (designation_name) DO NOTHING;