import api from "./axios";

export const loginUser = (data) => {
    return api.post("/auth/login", data);
};

export const getCurrentUser = () => {
    return api.get("/auth/me");
};

export const getProfile = () =>
    api.get("/auth/me");

export const changePassword = (data) =>
    api.put("/auth/change-password", data);