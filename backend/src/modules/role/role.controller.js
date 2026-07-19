const roleService = require("./role.service");

class RoleController {

    // Create Role
    async createRole(req, res, next) {

        try {

            const data = await roleService.createRole(req.body);

            res.status(201).json({
                success: true,
                message: "Role created successfully",
                data
            });

        } catch (error) {
            next(error);
        }

    }

    // Get Roles
    async getRoles(req, res, next) {

        try {

            const data = await roleService.getRoles(req.query);

            res.status(200).json({
                success: true,
                message: "Roles fetched successfully",
                data
            });

        } catch (error) {
            next(error);
        }

    }

    // Get Role By ID
    async getRoleById(req, res, next) {

        try {

            const data = await roleService.getRoleById(req.params.id);

            res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            next(error);
        }

    }

    // Update Role
    async updateRole(req, res, next) {

        try {

            const data = await roleService.updateRole(
                req.params.id,
                req.body
            );

            res.status(200).json({
                success: true,
                message: "Role updated successfully",
                data
            });

        } catch (error) {
            next(error);
        }

    }

    // Delete Role
    async deleteRole(req, res, next) {

        try {

            const data = await roleService.deleteRole(req.params.id);

            res.status(200).json({
                success: true,
                message: data.message
            });

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new RoleController();