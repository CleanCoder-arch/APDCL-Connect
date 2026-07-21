const supabase = require("../../config/supabase");
const bcrypt = require("bcryptjs");

class EmployeeService {

    // ==========================================
    // Create Employee
    // ==========================================

    async createEmployee(employeeData) {

        // Check Employee Code
        const { data: existingCode } = await supabase
            .from("employees")
            .select("id")
            .eq(
                "employee_code",
                employeeData.employeeCode
            )
            .maybeSingle();

        if (existingCode) {
            throw new Error(
                "Employee Code already exists"
            );
        }

        // Check Email
        const { data: existingEmail } =
            await supabase
                .from("employees")
                .select("id")
                .eq(
                    "email",
                    employeeData.email
                )
                .maybeSingle();

        if (existingEmail) {
            throw new Error(
                "Email already exists"
            );
        }

        // Hash Password
        const passwordHash =
            await bcrypt.hash(
                employeeData.password,
                10
            );

        // Insert Employee
        const { data, error } =
            await supabase
                .from("employees")
                .insert({
                    employee_code:
                        employeeData.employeeCode,

                    full_name:
                        employeeData.fullName,

                    email:
                        employeeData.email,

                    phone:
                        employeeData.phone,

                    department_id:
                        employeeData.departmentId,

                    designation_id:
                        employeeData.designationId,

                    role_id:
                        employeeData.roleId,

                    password_hash:
                        passwordHash,

                    status: "ACTIVE"
                })
                .select()
                .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }


    // ==========================================
    // Get All Employees
    // ==========================================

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

        const offset =
            (Number(page) - 1) *
            Number(limit);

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

    department_id,
    designation_id,
    role_id,

    roles(
        id,
        role_name
    ),

    departments(
        id,
        department_name
    ),

    designations(
        id,
        designation_name
    )
    `,
                { count: "exact" }
            );
        // ======================================
        // Search
        // ======================================

        if (search) {
            queryBuilder =
                queryBuilder.or(
                    `employee_code.ilike.%${search}%,full_name.ilike.%${search}%,email.ilike.%${search}%`
                );
        }

        // ======================================
        // Status Filter
        // ======================================

        if (status) {
            queryBuilder =
                queryBuilder.eq(
                    "status",
                    status
                );
        }

        // ======================================
        // Department Filter
        // ======================================

        if (department) {
            queryBuilder =
                queryBuilder.eq(
                    "departments.department_name",
                    department
                );
        }

        // ======================================
        // Role Filter
        // ======================================

        if (role) {
            queryBuilder =
                queryBuilder.eq(
                    "roles.role_name",
                    role
                );
        }

        // ======================================
        // Sorting
        // ======================================

        if (sort === "oldest") {

            queryBuilder =
                queryBuilder.order(
                    "created_at",
                    {
                        ascending: true
                    }
                );

        } else if (sort === "az") {

            queryBuilder =
                queryBuilder.order(
                    "full_name",
                    {
                        ascending: true
                    }
                );

        } else if (sort === "za") {

            queryBuilder =
                queryBuilder.order(
                    "full_name",
                    {
                        ascending: false
                    }
                );

        } else {

            queryBuilder =
                queryBuilder.order(
                    "created_at",
                    {
                        ascending: false
                    }
                );
        }

        // ======================================
        // Pagination
        // ======================================

        queryBuilder =
            queryBuilder.range(
                offset,
                offset +
                Number(limit) -
                1
            );

        // ======================================
        // Execute Query
        // ======================================

        const {
            data,
            error,
            count
        } = await queryBuilder;

        if (error) {
            throw error;
        }

        return {
            employees: data || [],
            total: count || 0,
            page: Number(page),
            limit: Number(limit),

            totalPages: Math.ceil(
                (count || 0) /
                Number(limit)
            )
        };
    }


    // ==========================================
    // Get Employee By ID
    // ==========================================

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

            department_id,
            designation_id,
            role_id,

            roles(
                id,
                role_name
            ),

            departments(
                id,
                department_name
            ),

            designations(
                id,
                designation_name
            )
        `)
            .eq("id", id)
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }


    // ==========================================
    // Update Employee
    // Partial Update Supported
    // ==========================================

    async updateEmployee(
        id,
        employeeData
    ) {

        // ======================================
        // Check Employee Exists
        // ======================================

        const {
            data: existingEmployee,
            error: findError
        } = await supabase
            .from("employees")
            .select(`
                id,
                email
            `)
            .eq("id", id)
            .single();

        if (
            findError ||
            !existingEmployee
        ) {
            throw new Error(
                "Employee not found"
            );
        }


        // ======================================
        // Check Email Uniqueness
        // ONLY if email is being updated
        // ======================================

        if (
            employeeData.email &&
            employeeData.email !==
            existingEmployee.email
        ) {

            const {
                data: emailExists,
                error: emailCheckError
            } = await supabase
                .from("employees")
                .select("id")
                .eq(
                    "email",
                    employeeData.email
                )
                .neq("id", id)
                .maybeSingle();

            if (emailCheckError) {
                throw new Error(
                    emailCheckError.message
                );
            }

            if (emailExists) {
                throw new Error(
                    "Email already exists"
                );
            }
        }


        // ======================================
        // Build Dynamic Update Object
        // ======================================

        const updateData = {};

        if (
            employeeData.fullName !==
            undefined
        ) {
            updateData.full_name =
                employeeData.fullName;
        }

        if (
            employeeData.email !==
            undefined
        ) {
            updateData.email =
                employeeData.email;
        }

        if (
            employeeData.phone !==
            undefined
        ) {
            updateData.phone =
                employeeData.phone;
        }

        if (
            employeeData.departmentId !==
            undefined
        ) {
            updateData.department_id =
                employeeData.departmentId;
        }

        if (
            employeeData.designationId !==
            undefined
        ) {
            updateData.designation_id =
                employeeData.designationId;
        }

        if (
            employeeData.roleId !==
            undefined
        ) {
            updateData.role_id =
                employeeData.roleId;
        }

        if (
            employeeData.status !==
            undefined
        ) {
            updateData.status =
                employeeData.status;
        }


        // ======================================
        // Prevent Empty Update
        // ======================================

        if (
            Object.keys(updateData)
                .length === 0
        ) {
            throw new Error(
                "No valid fields provided for update"
            );
        }


        console.log(
            "Updating employee:",
            id
        );

        console.log(
            "Fields being updated:",
            updateData
        );


        // ======================================
        // Update Employee
        // ======================================

        const {
            data,
            error
        } = await supabase
            .from("employees")
            .update(updateData)
            .eq("id", id)
            .select(`
                id,
                employee_code,
                full_name,
                email,
                phone,
                status,

                department_id,
                designation_id,
                role_id,

                roles(
                    id,
                    role_name
                ),

                departments(
                    id,
                    department_name
                ),

                designations(
                    id,
                    designation_name
                )
            `)
            .single();

        if (error) {
            throw new Error(
                error.message
            );
        }

        return data;
    }


    // ==========================================
    // Delete / Deactivate Employee
    // ==========================================

    async deleteEmployee(id) {

        // Check Employee Exists

        const {
            data: employee,
            error: findError
        } = await supabase
            .from("employees")
            .select("id")
            .eq("id", id)
            .single();

        if (
            findError ||
            !employee
        ) {
            throw new Error(
                "Employee not found"
            );
        }

        // ======================================
        // Soft Delete
        // ======================================

        const {
            data,
            error
        } = await supabase
            .from("employees")
            .update({
                status: "INACTIVE"
            })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(
                error.message
            );
        }

        return data;
    }


}

module.exports =
    new EmployeeService();