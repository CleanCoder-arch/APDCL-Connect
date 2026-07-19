require("dotenv").config();

const bcrypt = require("bcryptjs");
const supabase = require("../src/config/supabase");

async function createAdmin() {
    try {

        // Find Admin Role
        const { data, error } = await supabase
            .from("roles")
            .select("*");

        console.log("Roles:", data);
        console.log("Error:", error);

        if (!role) {
            throw new Error("Admin role not found.");
        }

        // Find IT Department
        const { data: department } = await supabase
            .from("departments")
            .select("id")
            .eq("department_name", "IT")
            .single();

        if (!department) {
            throw new Error("IT department not found.");
        }

        // Find Manager Designation
        const { data: designation } = await supabase
            .from("designations")
            .select("id")
            .eq("designation_name", "Manager")
            .single();

        if (!designation) {
            throw new Error("Manager designation not found.");
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        // Insert Admin
        const { error } = await supabase
            .from("employees")
            .insert({
                employee_code: "ADMIN001",
                full_name: "System Administrator",
                email: "admin@apdcl.com",
                phone: "9999999999",
                department_id: department.id,
                designation_id: designation.id,
                role_id: role.id,
                password_hash: hashedPassword,
                status: "ACTIVE"
            });

        if (error) {
            throw error;
        }

        console.log("✅ Admin created successfully!");

    } catch (err) {
        console.error("❌ Error:", err.message);
    }
}

createAdmin();