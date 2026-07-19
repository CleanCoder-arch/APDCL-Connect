const supabase = require("../../config/supabase");

class ComplaintCategoryService {

    async getAllCategories() {

        const { data, error } = await supabase
            .from("complaint_categories")
            .select("*")
            .order("category_name", {
                ascending: true
            });

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

}

module.exports = new ComplaintCategoryService();