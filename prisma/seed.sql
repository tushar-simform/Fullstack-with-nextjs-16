-- Insert sample departments
INSERT INTO departments (id, name, description, location, "createdAt", "updatedAt")
VALUES 
  ('dept_eng_001', 'Engineering', 'Software Development Team', 'Building A', NOW(), NOW()),
  ('dept_hr_001', 'Human Resources', 'HR and Recruitment', 'Building B', NOW(), NOW()),
  ('dept_sales_001', 'Sales', 'Sales and Business Development', 'Building A', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert sample employees
INSERT INTO employees (id, "firstName", "lastName", email, phone, position, salary, "hireDate", "departmentId", "createdAt", "updatedAt")
VALUES 
  ('emp_001', 'John', 'Doe', 'john.doe@company.com', '+1-555-0101', 'Senior Software Engineer', 120000, '2022-01-15', 'dept_eng_001', NOW(), NOW()),
  ('emp_002', 'Jane', 'Smith', 'jane.smith@company.com', '+1-555-0102', 'Full Stack Developer', 95000, '2022-03-20', 'dept_eng_001', NOW(), NOW()),
  ('emp_003', 'Emily', 'Brown', 'emily.brown@company.com', '+1-555-0201', 'HR Manager', 90000, '2020-05-15', 'dept_hr_001', NOW(), NOW()),
  ('emp_004', 'Robert', 'Taylor', 'robert.taylor@company.com', '+1-555-0301', 'Sales Manager', 95000, '2021-03-10', 'dept_sales_001', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;
