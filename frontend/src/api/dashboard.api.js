import api from "./axios";

export const getDashboard = () =>
    api.get("/dashboard/stats");

export const getEmployeeDashboard = () =>
    axiosInstance.get("/dashboard/employee");

