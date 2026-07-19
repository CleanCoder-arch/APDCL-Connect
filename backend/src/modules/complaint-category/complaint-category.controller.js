const complaintCategoryService = require("./complaint-category.service");

class ComplaintCategoryController {

    async getAllCategories(req, res, next) {

        try {

            const categories =
                await complaintCategoryService.getAllCategories();

            res.status(200).json({
                success: true,
                message: "Complaint categories fetched successfully",
                data: categories
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new ComplaintCategoryController();