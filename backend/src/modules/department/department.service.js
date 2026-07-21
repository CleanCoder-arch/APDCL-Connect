const supabase = require("../../config/supabase");

class DepartmentService {

    // Create Department
    async createDepartment(departmentData) {

        // Check duplicate department name
        const { data: existingDepartment } = await supabase
            .from("departments")
            .select("id")
            .eq("department_name", departmentData.departmentName)
            .maybeSingle();

        if (existingDepartment) {
            throw new Error("Department already exists");
        }

        const { data, error } = await supabase
            .from("departments")
            .insert({
                department_name: departmentData.departmentName
            })
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async getDepartmentDashboard() {

        const { data, error } = await supabase
            .from("departments")
            .select(`
            id,
            department_name,
            employees (
                id,
                status
            )
        `);

        if (error) {
            throw new Error(error.message);
        }

        console.log("Department Dashboard Data:");
        console.log(JSON.stringify(data, null, 2));

        const departments = data.map((department) => {

            const employees = department.employees || [];

            const employeeCount = employees.length;

            const activeEmployees =
                employees.filter(
                    (employee) => employee.status === "ACTIVE"
                ).length;

            const inactiveEmployees =
                employees.filter(
                    (employee) => employee.status !== "ACTIVE"
                ).length;

            return {
                id: department.id,
                department_name: department.department_name,
                employee_count: employeeCount,
                active: activeEmployees,
                inactive: inactiveEmployees,
            };

        });

        const summary = {
            totalDepartments: departments.length,
            totalEmployees: departments.reduce(
                (sum, department) => sum + department.employee_count,
                0
            ),
            activeEmployees: departments.reduce(
                (sum, department) => sum + department.active,
                0
            ),
            inactiveEmployees: departments.reduce(
                (sum, department) => sum + department.inactive,
                0
            ),
        };

        return {
            summary,
            departments,
        };

    }

    // Get Departments
    async getDepartments(query) {

        const {
            search,
            page = 1,
            limit = 10,
            sort = "newest"
        } = query;

        const offset = (page - 1) * limit;

        let queryBuilder = supabase
            .from("departments")
            .select(`
    *,
    employees(id)
`, { count: "exact" })

        // Search
        if (search) {
            queryBuilder = queryBuilder.ilike(
                "department_name",
                `%${search}%`
            );
        }

        // Sorting
        if (sort === "oldest") {

            queryBuilder = queryBuilder.order(
                "created_at",
                { ascending: true }
            );

        } else if (sort === "az") {

            queryBuilder = queryBuilder.order(
                "department_name",
                { ascending: true }
            );

        } else if (sort === "za") {

            queryBuilder = queryBuilder.order(
                "department_name",
                { ascending: false }
            );

        } else {

            queryBuilder = queryBuilder.order(
                "created_at",
                { ascending: false }
            );

        }

        queryBuilder = queryBuilder.range(
            offset,
            offset + Number(limit) - 1
        );

        const { data, error, count } = await queryBuilder;

        if (error) {
            throw new Error(error.message);
        }

        const departments = data.map((department) => ({
            ...department,
            employee_count: department.employees
                ? department.employees.length
                : 0,
        }));

        return {

            departments: data,

            total: count,

            page: Number(page),

            limit: Number(limit),

            totalPages: Math.ceil(count / limit)

        };
    }

    // Get Department By ID
    async getDepartmentById(id) {

        const { data, error } = await supabase
            .from("departments")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            throw new Error("Department not found");
        }

        return data;
    }

    // Update Department
    async updateDepartment(id, departmentData) {

        const { data: department } = await supabase
            .from("departments")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!department) {
            throw new Error("Department not found");
        }

        const { data: duplicate } = await supabase
            .from("departments")
            .select("id")
            .eq("department_name", departmentData.departmentName)
            .neq("id", id)
            .maybeSingle();

        if (duplicate) {
            throw new Error("Department already exists");
        }

        const { data, error } = await supabase
            .from("departments")
            .update({
                department_name: departmentData.departmentName,
            })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    // Soft Delete
    async deleteDepartment(id) {

        const { data: department } = await supabase
            .from("departments")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!department) {
            throw new Error("Department not found");
        }

        const { data, error } = await supabase
            .from("departments")
            .delete()
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async getDepartmentEmployees(departmentId) {

        const { data, error } = await supabase
            .from("employees")
            .select(`
                id,
                employee_code,
                full_name,
                email,
                phone,
                status,
                designations (
                    designation_name
                ),
                roles (
                    role_name
                )
            `)
            .eq("department_id", departmentId)
            .order("full_name");

        if (error) {
            throw new Error(error.message);
        }

        return data;

    }

}

module.exports = new DepartmentService();