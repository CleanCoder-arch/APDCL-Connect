import api from "./axios";

// Get Designations
export const getDesignations = (params) =>
    api.get("/designations", {
        params,
    });

// Get Designation By ID
export const getDesignationById = (id) =>
    api.get(`/designations/${id}`);

// Create Designation
export const createDesignation = (data) =>
    api.post("/designations", data);

// Update Designation
export const updateDesignation = (id, data) =>
    api.put(`/designations/${id}`, data);

// Delete Designation
export const deleteDesignation = (id) =>
    api.delete(`/designations/${id}`);