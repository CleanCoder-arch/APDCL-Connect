const designationService = require("./designation.service");

class DesignationController {

    // Create Designation
    async createDesignation(req, res, next) {
        try {

            const designation = await designationService.createDesignation(req.body);

            res.status(201).json({
                success: true,
                message: "Designation created successfully",
                data: designation
            });

        } catch (error) {
            next(error);
        }
    }

    // Get Designations
    async getDesignations(req, res, next) {
        try {

            const result = await designationService.getDesignations(req.query);

            res.status(200).json({
                success: true,
                message: "Designations fetched successfully",
                data: result
            });

        } catch (error) {
            next(error);
        }
    }

    // Get Designation By ID
    async getDesignationById(req, res, next) {
        try {

            const designation = await designationService.getDesignationById(req.params.id);

            res.status(200).json({
                success: true,
                message: "Designation fetched successfully",
                data: designation
            });

        } catch (error) {
            next(error);
        }
    }

    // Update Designation
    async updateDesignation(req, res, next) {
        try {

            const designation = await designationService.updateDesignation(
                req.params.id,
                req.body
            );

            res.status(200).json({
                success: true,
                message: "Designation updated successfully",
                data: designation
            });

        } catch (error) {
            next(error);
        }
    }

    // Delete Designation
    async deleteDesignation(req, res, next) {
        try {

            const result = await designationService.deleteDesignation(req.params.id);

            res.status(200).json({
                success: true,
                message: result.message
            });

        } catch (error) {
            next(error);
        }
    }

}

module.exports = new DesignationController();