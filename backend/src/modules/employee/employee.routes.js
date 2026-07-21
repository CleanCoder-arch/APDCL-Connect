const express = require("express");

const router = express.Router();

const employeeController =
    require("./employee.controller");

const verifyToken =
    require("../../middleware/auth.middleware");

const authorize =
    require("../../middleware/role.middleware");

const validate =
    require("../../middleware/validate.middleware");

const {
    createEmployeeSchema,
    updateEmployeeSchema
} = require("./employee.validator");


// ==========================================
// CREATE EMPLOYEE - ADMIN
// ==========================================

router.post(
    "/",
    verifyToken,
    authorize("Admin"),
    validate(createEmployeeSchema),
    employeeController.createEmployee
);


// ==========================================
// GET ALL EMPLOYEES - ADMIN
// ==========================================

router.get(
    "/",
    verifyToken,
    authorize("Admin"),
    employeeController.getAllEmployees
);


// ==========================================
// GET LOGGED-IN EMPLOYEE PROFILE
// IMPORTANT: Must stay ABOVE /:id
// ==========================================

router.get(
    "/me",
    verifyToken,
    employeeController.getMyProfile
);


// ==========================================
// GET EMPLOYEE BY ID - ADMIN
// ==========================================

router.get(
    "/:id",
    verifyToken,
    authorize("Admin"),
    employeeController.getEmployeeById
);


// ==========================================
// UPDATE EMPLOYEE - ADMIN
// Partial Update Supported
// ==========================================

router.put(
    "/:id",
    verifyToken,
    authorize("Admin"),
    validate(updateEmployeeSchema),
    employeeController.updateEmployee
);


// ==========================================
// DELETE / DEACTIVATE EMPLOYEE - ADMIN
// ==========================================

router.delete(
    "/:id",
    verifyToken,
    authorize("Admin"),
    employeeController.deleteEmployee
);


module.exports = router;