const express = require("express");

const router = express.Router();

const complaintController = require("./complaint.controller");

const verifyToken = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");
const validate = require("../../middleware/validate.middleware");

const {
    createComplaintSchema,
    updateComplaintSchema,
    assignComplaintSchema,
    updateStatusSchema
} = require("./complaint.validator");

/* ======================================================
   Complaint CRUD
====================================================== */

// Create Complaint
router.post(
    "/",
    verifyToken,
    validate(createComplaintSchema),
    complaintController.createComplaint
);

// Get All Complaints
router.get(
    "/",
    verifyToken,
    complaintController.getAllComplaints
);

// Get My Complaints
router.get(
    "/my",
    verifyToken,
    complaintController.getMyComplaints
);

// Get Assigned Complaints
router.get(
    "/assigned",
    verifyToken,
    complaintController.getAssignedComplaints
);

// Get Complaint Statistics
router.get(
    "/stats",
    verifyToken,
    complaintController.getComplaintStats
);

// Get Priority Statistics
router.get(
    "/priority-stats",
    verifyToken,
    complaintController.getPriorityStats
);

// Get Department Statistics
router.get(
    "/department-stats",
    verifyToken,
    complaintController.getDepartmentStats
);

// Get Monthly Statistics
router.get(
    "/monthly-stats",
    verifyToken,
    complaintController.getMonthlyStats
);

// Get Recent Complaints
router.get(
    "/recent",
    verifyToken,
    complaintController.getRecentComplaints
);

// Get Complaint By ID
router.get(
    "/:id",
    verifyToken,
    complaintController.getComplaintById
);

// Update Complaint
router.put(
    "/:id",
    verifyToken,
    validate(updateComplaintSchema),
    complaintController.updateComplaint
);

// Delete Complaint
router.delete(
    "/:id",
    verifyToken,
    complaintController.deleteComplaint
);

// Assign Complaint
router.patch(
    "/:id/assign",
    verifyToken,
    authorize("Admin"),
    validate(assignComplaintSchema),
    complaintController.assignComplaint
);

// Update Complaint Status
router.patch(
    "/:id/status",
    verifyToken,
    validate(updateStatusSchema),
    complaintController.updateComplaintStatus
);

module.exports = router;