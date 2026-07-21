const departmentService = require("./department.service");

class DepartmentController {

    async createDepartment(req, res, next) {
        try {
            const department =
                await departmentService.createDepartment(req.body);

            return res.status(201).json({
                success: true,
                message: "Department created successfully",
                data: department
            });

        } catch (error) {
            next(error);
        }
    }


    async getDepartments(req, res, next) {
        try {
            const departments =
                await departmentService.getDepartments(req.query);

            return res.status(200).json({
                success: true,
                message: "Departments fetched successfully",
                data: departments
            });

        } catch (error) {
            next(error);
        }
    }


    async getDepartmentById(req, res, next) {
        try {
            const department =
                await departmentService.getDepartmentById(req.params.id);

            return res.status(200).json({
                success: true,
                message: "Department fetched successfully",
                data: department
            });

        } catch (error) {
            next(error);
        }
    }


    async updateDepartment(req, res, next) {
        try {
            const department =
                await departmentService.updateDepartment(
                    req.params.id,
                    req.body
                );

            return res.status(200).json({
                success: true,
                message: "Department updated successfully",
                data: department
            });

        } catch (error) {
            next(error);
        }
    }


    async deleteDepartment(req, res, next) {
        try {
            const department =
                await departmentService.deleteDepartment(req.params.id);

            return res.status(200).json({
                success: true,
                message: "Department deactivated successfully",
                data: department
            });

        } catch (error) {
            next(error);
        }
    }

    async getDepartmentDashboard(req, res, next) {

        try {

            const dashboard =
                await departmentService.getDepartmentDashboard();

            return res.status(200).json({

                success: true,

                message: "Department dashboard fetched successfully",

                data: dashboard

            });

        } catch (error) {

            next(error);

        }

    }

    async getDepartmentEmployees(req, res, next) {

    try {

        const employees =
            await departmentService.getDepartmentEmployees(
                req.params.id
            );

        return res.status(200).json({

            success: true,

            message: "Department employees fetched successfully",

            data: employees

        });

    } catch (error) {

        next(error);

    }

}

}

module.exports = new DepartmentController();