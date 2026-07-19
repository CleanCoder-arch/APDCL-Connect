const supabase = require("../../config/supabase");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class AuthService {

    async login(employeeCode, password) {

        // 1. Find employee
        const { data: employee, error } = await supabase
            .from("employees")
            .select("*")
            .eq("employee_code", employeeCode)
            .single();

        if (error) {
            console.log("Supabase Error:", error);
            throw error;
        }

        if (!employee) {
            throw new Error("Employee not found");
        }

        console.log("Employee Found:", employee);

        const { data: role } = await supabase
            .from("roles")
            .select("role_name")
            .eq("id", employee.role_id)
            .single();

        if (!role) {
            throw new Error("Role not found");
        }

        if (error || !role) {
            throw new Error("Invalid Employee Code or Password");
        }

        // 2. Check employee status
        if (employee.status !== "ACTIVE") {
            throw new Error("Account is not active");
        }

        // 3. Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            employee.password_hash
        );

        if (!isPasswordValid) {
            throw new Error("Invalid Employee Code or Password");
        }

        if (!role) {
            throw new Error("Role not found");
        }

        // 4. Generate JWT
        const token = jwt.sign(
            {
                id: employee.id,
                role: role.role_name,
                employeeCode: employee.employee_code
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );

        return {
            token,
            employee,
            role
        };

    }

    async getProfile(id) {
        const { data, error } = await supabase
            .from("employees")
            .select(`
            id,
            employee_code,
            full_name,
            email,
            phone,
            status,
            departments (
                department_name
            ),
            designations (
                designation_name
            ),
            roles (
                role_name
            )
        `)
            .eq("id", id)
            .single();

        if (error) throw error;

        return data;
    }

    async changePassword(userId, currentPassword, newPassword) {

        const { data: employee, error } = await supabase
            .from("employees")
            .select("*")
            .eq("id", userId)
            .single();

        if (error || !employee) {
            throw new Error("Employee not found");
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            employee.password_hash
        );

        if (!isMatch) {
            throw new Error("Current password is incorrect");
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        const { error: updateError } = await supabase
            .from("employees")
            .update({
                password_hash: hashedPassword,
            })
            .eq("id", userId);

        if (updateError) {
            throw updateError;
        }

        return true;
    }

}

module.exports = new AuthService();