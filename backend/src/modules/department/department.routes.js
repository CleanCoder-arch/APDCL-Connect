const express = require("express");

const router = express.Router();

const departmentController = require("./department.controller");

const verifyToken = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");
const validate = require("../../middleware/validate.middleware");
const authMiddleware = require("../../middleware/auth.middleware");

const {
    createDepartmentSchema,
    updateDepartmentSchema
} = require("./department.validator");

// Create Department
router.post(
    "/",
    verifyToken,
    authorize("Admin"),
    validate(createDepartmentSchema),
    departmentController.createDepartment
);

// Get All Departments
router.get(
    "/",
    verifyToken,
    departmentController.getDepartments
);

router.get(
    "/dashboard",
    authMiddleware,
    departmentController.getDepartmentDashboard
);

// Get Department By ID
router.get(
    "/:id",
    verifyToken,
    authorize("Admin"),
    departmentController.getDepartmentById
);

// Update Department
router.put(
    "/:id",
    verifyToken,
    authorize("Admin"),
    validate(updateDepartmentSchema),
    departmentController.updateDepartment
);

// Soft Delete Department
router.delete(
    "/:id",
    verifyToken,
    authorize("Admin"),
    departmentController.deleteDepartment
);

router.get(
    "/:id/employees",
    authMiddleware,
    departmentController.getDepartmentEmployees
);

module.exports = router;