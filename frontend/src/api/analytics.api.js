import api from "./axios";

export const getAnalytics = () =>
    api.get("/dashboard/stats");

export const getStatusChart = () =>
    api.get("/dashboard/status-chart");

export const getPriorityChart = () =>
    api.get("/dashboard/priority-chart");

export const getMonthlyChart = () =>
    api.get("/dashboard/monthly-chart");