const supabase = require("../../config/supabase");

class RoleService {

    // Create Role
    async createRole(roleData) {

        const { data: existingRole } = await supabase
            .from("roles")
            .select("id")
            .eq("role_name", roleData.roleName)
            .maybeSingle();

        if (existingRole) {
            throw new Error("Role already exists");
        }

        const { data, error } = await supabase
            .from("roles")
            .insert({
                role_name: roleData.roleName
            })
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    // Get Roles
    async getRoles(query) {

        const {
            search,
            page = 1,
            limit = 10,
            sort = "newest"
        } = query;

        const offset = (page - 1) * limit;

        let queryBuilder = supabase
            .from("roles")
            .select("*", { count: "exact" });

        if (search) {
            queryBuilder = queryBuilder.ilike(
                "role_name",
                `%${search}%`
            );
        }

        if (sort === "oldest") {

            queryBuilder = queryBuilder.order(
                "created_at",
                { ascending: true }
            );

        } else if (sort === "az") {

            queryBuilder = queryBuilder.order(
                "role_name",
                { ascending: true }
            );

        } else if (sort === "za") {

            queryBuilder = queryBuilder.order(
                "role_name",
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

        return {
            roles: data,
            total: count,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(count / limit)
        };
    }

    // Get Role By ID
    async getRoleById(id) {

        const { data, error } = await supabase
            .from("roles")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            throw new Error("Role not found");
        }

        return data;
    }

    // Update Role
    async updateRole(id, roleData) {

        const { data: role } = await supabase
            .from("roles")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!role) {
            throw new Error("Role not found");
        }

        const { data: duplicate } = await supabase
            .from("roles")
            .select("id")
            .eq("role_name", roleData.roleName)
            .neq("id", id)
            .maybeSingle();

        if (duplicate) {
            throw new Error("Role already exists");
        }

        const { data, error } = await supabase
            .from("roles")
            .update({
                role_name: roleData.roleName
            })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    // Delete Role
    async deleteRole(id) {

        const { data: role } = await supabase
            .from("roles")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!role) {
            throw new Error("Role not found");
        }

        const { error } = await supabase
            .from("roles")
            .delete()
            .eq("id", id);

        if (error) {
            throw new Error(error.message);
        }

        return {
            message: "Role deleted successfully"
        };
    }

}

module.exports = new RoleService();