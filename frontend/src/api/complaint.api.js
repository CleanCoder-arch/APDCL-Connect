import api from "./axios";

// ===============================
// CRUD
// ===============================

// Get All Complaints
export const getComplaints = (params) =>
    api.get("/complaints", { params });

// Get Complaint By ID
export const getComplaintById = (id) =>
    api.get(`/complaints/${id}`);

// Create Complaint
export const createComplaint = (data) =>
    api.post("/complaints", data);

// Update Complaint
export const updateComplaint = (id, data) =>
    api.put(`/complaints/${id}`, data);

// Delete Complaint
export const deleteComplaint = (id) =>
    api.delete(`/complaints/${id}`);

// ===============================
// Assignment & Status
// ===============================


// ===============================
// Employee APIs
// ===============================

// Logged-in Employee Complaints
export const getMyComplaints = () =>
    api.get("/complaints/my");

// Assigned Complaints
export const getAssignedComplaints = () =>
    api.get("/complaints/assigned");

// ===============================
// Dashboard APIs
// ===============================

// Overall Stats
export const getComplaintStats = () =>
    api.get("/complaints/stats");

// Priority Chart
export const getPriorityStats = () =>
    api.get("/complaints/priority-stats");

// Department Chart
export const getDepartmentStats = () =>
    api.get("/complaints/department-stats");

// Monthly Chart
export const getMonthlyStats = () =>
    api.get("/complaints/monthly-stats");

// Recent Complaints
export const getRecentComplaints = () =>
    api.get("/complaints/recent");

export const getComplaintCategories = () =>
    api.get("/complaint-categories");

export const assignComplaint = (id, assignedTo) =>
    api.patch(`/complaints/${id}/assign`, {
        assignedTo
    });

export const updateComplaintStatus = (
    id,
    status,
    remarks
) =>
    api.patch(
        `/complaints/${id}/status`,
        {
            status,
            remarks
        }
    );