const supabase = require("../../config/supabase");

class DesignationService {

    // Create Designation
    async createDesignation(designationData) {

        const { data: existingDesignation } = await supabase
            .from("designations")
            .select("id")
            .eq("designation_name", designationData.designationName)
            .maybeSingle();

        if (existingDesignation) {
            throw new Error("Designation already exists");
        }

        const { data, error } = await supabase
            .from("designations")
            .insert({
                designation_name: designationData.designationName
            })
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    // Get Designations
    async getDesignations(query) {

        const {
            search,
            page = 1,
            limit = 10,
            sort = "newest"
        } = query;

        const offset = (page - 1) * limit;

        let queryBuilder = supabase
            .from("designations")
            .select("*", { count: "exact" });

        if (search) {
            queryBuilder = queryBuilder.ilike(
                "designation_name",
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
                "designation_name",
                { ascending: true }
            );

        } else if (sort === "za") {

            queryBuilder = queryBuilder.order(
                "designation_name",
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
            designations: data,
            total: count,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(count / limit)
        };
    }

    // Get Designation By ID
    async getDesignationById(id) {

        const { data, error } = await supabase
            .from("designations")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            throw new Error("Designation not found");
        }

        return data;
    }

    // Update Designation
    async updateDesignation(id, designationData) {

        const { data: designation } = await supabase
            .from("designations")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!designation) {
            throw new Error("Designation not found");
        }

        const { data: duplicate } = await supabase
            .from("designations")
            .select("id")
            .eq("designation_name", designationData.designationName)
            .neq("id", id)
            .maybeSingle();

        if (duplicate) {
            throw new Error("Designation already exists");
        }

        const { data, error } = await supabase
            .from("designations")
            .update({
                designation_name: designationData.designationName
            })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    // Delete Designation
    async deleteDesignation(id) {

        const { data: designation } = await supabase
            .from("designations")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!designation) {
            throw new Error("Designation not found");
        }

        const { error } = await supabase
            .from("designations")
            .delete()
            .eq("id", id);

        if (error) {
            throw new Error(error.message);
        }

        return {
            message: "Designation deleted successfully"
        };
    }

}

module.exports = new DesignationService();