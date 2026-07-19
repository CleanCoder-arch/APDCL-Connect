const supabase = require("../../config/supabase");
const bcrypt = require("bcryptjs");

class EmployeeService {

    async createEmployee(employeeData) {

        // Check Employee Code
        const { data: existingCode } = await supabase
            .from("employees")
            .select("id")
            .eq("employee_code", employeeData.employeeCode)
            .maybeSingle();

        if (existingCode) {
            throw new Error("Employee Code already exists");
        }

        // Check Email
        const { data: existingEmail } = await supabase
            .from("employees")
            .select("id")
            .eq("email", employeeData.email)
            .maybeSingle();

        if (existingEmail) {
            throw new Error("Email already exists");
        }

        // Hash Password
        const passwordHash = await bcrypt.hash(employeeData.password, 10);

        // Insert Employee
        const { data, error } = await supabase
            .from("employees")
            .insert({
                employee_code: employeeData.employeeCode,
                full_name: employeeData.fullName,
                email: employeeData.email,
                phone: employeeData.phone,
                department_id: employeeData.departmentId,
                designation_id: employeeData.designationId,
                role_id: employeeData.roleId,
                password_hash: passwordHash,
                status: "ACTIVE"
            })
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async getAllEmployees(query) {

        const {
            search,
            page = 1,
            limit = 10,
            status,
            role,
            department,
            sort = "newest"
        } = query;

        const offset = (page - 1) * limit;

        let queryBuilder = supabase
            .from("employees")
            .select(
                `
        id,
        employee_code,
        full_name,
        email,
        phone,
        status,
        roles(role_name),
        departments(department_name),
        designations(designation_name)
    `,
                { count: "exact" }
            );

        // Search
        if (search) {
            queryBuilder = queryBuilder.or(
                `employee_code.ilike.%${search}%,full_name.ilike.%${search}%,email.ilike.%${search}%`
            );
        }

        // Status Filter
        if (status) {
            queryBuilder = queryBuilder.eq("status", status);
        }

        // Department Filter
        if (department) {
            queryBuilder = queryBuilder.eq(
                "departments.department_name",
                department
            );
        }

        // Role Filter
        if (role) {
            queryBuilder = queryBuilder.eq(
                "roles.role_name",
                role
            );
        }

        // Sorting
        if (sort === "oldest") {
            queryBuilder = queryBuilder.order("created_at", {
                ascending: true
            });
        }

        else if (sort === "az") {
            queryBuilder = queryBuilder.order("full_name", {
                ascending: true
            });
        }

        else if (sort === "za") {
            queryBuilder = queryBuilder.order("full_name", {
                ascending: false
            });
        }

        else {
            // newest
            queryBuilder = queryBuilder.order("created_at", {
                ascending: false
            });
        }

        // Pagination
        queryBuilder = queryBuilder.range(
            offset,
            offset + Number(limit) - 1
        );

        // Execute Query
        const { data, error, count } = await queryBuilder;

        if (error) {
            throw error;
        }

        return {
            employees: data,
            total: count,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(count / limit)
        };
    }


    async getEmployeeById(id) {

        const { data, error } = await supabase
            .from("employees")
            .select(`
            id,
            employee_code,
            full_name,
            email,
            phone,
            status,
            roles(role_name),
            departments(department_name),
            designations(designation_name)
        `)
            .eq("id", id)
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async updateEmployee(id, employeeData) {

        // Check if employee exists
        const { data: existingEmployee, error: findError } = await supabase
            .from("employees")
            .select("id")
            .eq("id", id)
            .single();

        if (findError || !existingEmployee) {
            throw new Error("Employee not found");
        }

        // Check if email already belongs to another employee
        const { data: emailExists } = await supabase
            .from("employees")
            .select("id")
            .eq("email", employeeData.email)
            .neq("id", id)
            .maybeSingle();

        if (emailExists) {
            throw new Error("Email already exists");
        }

        // Update employee
        const { data, error } = await supabase
            .from("employees")
            .update({
                full_name: employeeData.fullName,
                email: employeeData.email,
                phone: employeeData.phone,
                department_id: employeeData.departmentId,
                designation_id: employeeData.designationId,
                role_id: employeeData.roleId,
                status: employeeData.status
            })
            .eq("id", id)
            .select(`
            id,
            employee_code,
            full_name,
            email,
            phone,
            status,
            roles(role_name),
            departments(department_name),
            designations(designation_name)
        `)
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async deleteEmployee(id) {

        // Check employee exists
        const { data: employee, error: findError } = await supabase
            .from("employees")
            .select("id")
            .eq("id", id)
            .single();

        if (findError || !employee) {
            throw new Error("Employee not found");
        }

        // Soft Delete
        const { data, error } = await supabase
            .from("employees")
            .update({
                status: "INACTIVE"
            })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }
}

module.exports = new EmployeeService();