const employeeService = require("./employee.service");

class EmployeeController {

    // ==========================================
    // CREATE EMPLOYEE
    // ==========================================

    async createEmployee(req, res, next) {
        try {
            // Request is already validated
            // by validate(createEmployeeSchema)
            // in employee.routes.js

            const employee =
                await employeeService.createEmployee(
                    req.body
                );

            return res.status(201).json({
                success: true,
                message:
                    "Employee created successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }
    }


    // ==========================================
    // GET ALL EMPLOYEES
    // ==========================================

    async getAllEmployees(req, res, next) {
        try {
            const employees =
                await employeeService.getAllEmployees(
                    req.query
                );

            return res.status(200).json({
                success: true,
                message:
                    "Employees fetched successfully",
                data: employees
            });

        } catch (error) {
            next(error);
        }
    }


    // ==========================================
    // GET EMPLOYEE BY ID
    // ==========================================

    async getEmployeeById(req, res, next) {
        try {
            const employee =
                await employeeService.getEmployeeById(
                    req.params.id
                );

            return res.status(200).json({
                success: true,
                message:
                    "Employee fetched successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }
    }


    // ==========================================
    // UPDATE EMPLOYEE
    // Supports Partial Update
    // ==========================================

    async updateEmployee(req, res, next) {
        try {
            const employee =
                await employeeService.updateEmployee(
                    req.params.id,
                    req.body
                );

            return res.status(200).json({
                success: true,
                message:
                    "Employee updated successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }
    }


    // ==========================================
    // DELETE / DEACTIVATE EMPLOYEE
    // ==========================================

    async deleteEmployee(req, res, next) {
        try {
            const employee =
                await employeeService.deleteEmployee(
                    req.params.id
                );

            return res.status(200).json({
                success: true,
                message:
                    "Employee deactivated successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }
    }


    // ==========================================
    // GET LOGGED-IN EMPLOYEE PROFILE
    // ==========================================

    async getMyProfile(req, res, next) {
        try {
            const employeeId = req.user.id;

            const employee =
                await employeeService.getEmployeeById(
                    employeeId
                );

            return res.status(200).json({
                success: true,
                message:
                    "Profile fetched successfully",
                data: employee
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new EmployeeController();