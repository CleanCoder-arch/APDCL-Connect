const express = require("express");

const router = express.Router();

const roleController = require("./role.controller");

const verifyToken = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");

const validate = require("../../middleware/validate.middleware");

const {
    createRoleSchema,
    updateRoleSchema
} = require("./role.validator");

// Create Role
router.post(
    "/",
    verifyToken,
    authorize("Admin"),
    validate(createRoleSchema),
    roleController.createRole
);

// Get Roles
router.get(
    "/",
    verifyToken,
    authorize("Admin"),
    roleController.getRoles
);

// Get Role By ID
router.get(
    "/:id",
    verifyToken,
    authorize("Admin"),
    roleController.getRoleById
);

// Update Role
router.put(
    "/:id",
    verifyToken,
    authorize("Admin"),
    validate(updateRoleSchema),
    roleController.updateRole
);

// Delete Role
router.delete(
    "/:id",
    verifyToken,
    authorize("Admin"),
    roleController.deleteRole
);

module.exports = router;