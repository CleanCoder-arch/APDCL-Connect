const employeeService = require("./employee.service");
const { createEmployeeSchema } = require("./employee.validator");

class EmployeeController {

    async createEmployee(req, res, next) {

        try {

            // 1. Validate Request
            const validatedData = createEmployeeSchema.parse(req.body);

            // 2. Call Service
            const employee = await employeeService.createEmployee(validatedData);

            // 3. Return Response
            return res.status(201).json({

                success: true,

                message: "Employee created successfully",

                data: employee

            });

        } catch (error) {

            next(error);

        }

    }

    async getAllEmployees(req, res, next) {

        try {

            const employees = await employeeService.getAllEmployees(req.query);

            return res.status(200).json({

                success: true,

                message: "Employees fetched successfully",

                data: employees

            });

        } catch (error) {

            next(error);

        }

    }

    async getEmployeeById(req, res, next) {

        try {

            const employee = await employeeService.getEmployeeById(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: "Employee fetched successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }

    }

    async updateEmployee(req, res, next) {

        try {

            const employee = await employeeService.updateEmployee(
                req.params.id,
                req.body
            );

            return res.status(200).json({
                success: true,
                message: "Employee updated successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }

    }

    async deleteEmployee(req, res, next) {

        try {

            const employee = await employeeService.deleteEmployee(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: "Employee deactivated successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }

    }

    async getMyProfile(req, res, next) {
    try {
        const employeeId = req.user.id;

        const employee =
            await employeeService.getEmployeeById(employeeId);

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: employee
        });

    } catch (error) {
        next(error);
    }
}

}

module.exports = new EmployeeController();