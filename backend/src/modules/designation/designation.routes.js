const express = require("express");

const router = express.Router();

const designationController = require("./designation.controller");

const verifyToken = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");

const validate = require("../../middleware/validate.middleware");

const {
    createDesignationSchema,
    updateDesignationSchema
} = require("./designation.validator");


// Create Designation
router.post(
    "/",
    verifyToken,
    authorize("Admin"),
    validate(createDesignationSchema),
    designationController.createDesignation
);

// Get Designations
router.get(
    "/",
    verifyToken,
    authorize("Admin"),
    designationController.getDesignations
);

// Get Designation By ID
router.get(
    "/:id",
    verifyToken,
    authorize("Admin"),
    designationController.getDesignationById
);

// Update Designation
router.put(
    "/:id",
    verifyToken,
    authorize("Admin"),
    validate(updateDesignationSchema),
    designationController.updateDesignation
);

// Delete Designation
router.delete(
    "/:id",
    verifyToken,
    authorize("Admin"),
    designationController.deleteDesignation
);

module.exports = router;