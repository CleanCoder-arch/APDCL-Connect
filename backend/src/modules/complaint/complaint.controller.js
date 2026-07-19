const complaintService = require("./complaint.service");

const {
    createComplaintSchema,
    updateComplaintSchema,
    assignComplaintSchema,
    updateStatusSchema
} = require("./complaint.validator");

class ComplaintController {

    async createComplaint(req, res, next) {

        try {

            const employeeId = req.user.id;

            const complaint = await complaintService.createComplaint(
                employeeId,
                req.body
            );

            res.status(201).json({
                success: true,
                message: "Complaint created successfully",
                data: complaint
            });

        } catch (err) {
            next(err);
        }

    }

    async getAllComplaints(req, res, next) {

        try {

            const complaints =
                await complaintService.getAllComplaints(req.query);

            res.status(200).json({
                success: true,
                message: "Complaints fetched successfully",
                data: complaints
            });

        } catch (err) {
            next(err);
        }

    }

    async getComplaintById(req, res, next) {

        try {

            const complaint =
                await complaintService.getComplaintById(req.params.id);

            res.status(200).json({
                success: true,
                message: "Complaint fetched successfully",
                data: complaint
            });

        } catch (err) {
            next(err);
        }

    }

    // Update Complaint
    async updateComplaint(req, res, next) {
        try {
            const complaint = await complaintService.updateComplaint(
                req.params.id,
                req.body
            );

            return res.status(200).json({
                success: true,
                message: "Complaint updated successfully",
                data: complaint
            });

        } catch (err) {
            next(err);
        }
    }

    // Delete Complaint
    async deleteComplaint(req, res, next) {

        try {

            const result =
                await complaintService.deleteComplaint(
                    req.params.id
                );

            res.status(200).json({
                success: true,
                message: result.message
            });

        } catch (err) {

            next(err);

        }

    }

    async assignComplaint(req, res, next) {
        try {
            const complaint = await complaintService.assignComplaint(
                req.params.id,
                req.body.assignedTo
            );

            return res.status(200).json({
                success: true,
                message: "Complaint assigned successfully",
                data: complaint
            });

        } catch (err) {
            next(err);
        }
    }

    async updateComplaintStatus(req, res, next) {
        try {
            const complaint = await complaintService.updateComplaintStatus(
                req.params.id,
                req.body.status,
                req.body.remarks
            );

            return res.status(200).json({
                success: true,
                message: "Complaint status updated successfully",
                data: complaint
            });

        } catch (err) {
            next(err);
        }
    }

    async getMyComplaints(req, res, next) {

        try {

            const complaints =
                await complaintService.getMyComplaints(
                    req.user.id
                );

            res.status(200).json({
                success: true,
                message: "My complaints fetched successfully",
                data: complaints
            });

        } catch (err) {

            next(err);

        }

    }

    async getAssignedComplaints(req, res, next) {

        try {

            const complaints =
                await complaintService.getAssignedComplaints(
                    req.user.id
                );

            res.status(200).json({
                success: true,
                message: "Assigned complaints fetched successfully",
                data: complaints
            });

        } catch (err) {

            next(err);

        }

    }

    async getComplaintStats(req, res, next) {

        try {

            const stats =
                await complaintService.getComplaintStats();

            res.status(200).json({
                success: true,
                message: "Complaint statistics fetched successfully",
                data: stats
            });

        } catch (err) {

            next(err);

        }

    }

    async getPriorityStats(req, res, next) {

        try {

            const stats =
                await complaintService.getPriorityStats();

            res.status(200).json({
                success: true,
                message: "Priority statistics fetched successfully",
                data: stats
            });

        } catch (err) {
            next(err);
        }

    }

    async getDepartmentStats(req, res, next) {

        try {

            const stats =
                await complaintService.getDepartmentStats();

            res.status(200).json({
                success: true,
                message: "Department statistics fetched successfully",
                data: stats
            });

        } catch (err) {
            next(err);
        }

    }

    async getMonthlyStats(req, res, next) {

        try {

            const stats =
                await complaintService.getMonthlyStats();

            res.status(200).json({
                success: true,
                message: "Monthly statistics fetched successfully",
                data: stats
            });

        } catch (err) {
            next(err);
        }

    }

    async getRecentComplaints(req, res, next) {

        try {

            const complaints =
                await complaintService.getRecentComplaints();

            res.status(200).json({
                success: true,
                message: "Recent complaints fetched successfully",
                data: complaints
            });

        } catch (err) {
            next(err);
        }

    }

}

module.exports = new ComplaintController();