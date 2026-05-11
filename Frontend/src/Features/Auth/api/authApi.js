import apiClient from "../../../Common/utils/api";

export const loginUser = (email, password) => {
    return apiClient.post("/login", { email, password });
};

export const registerUser = (name, email, password, role) => {
    return apiClient.post("/register", { name, email, password, priority: parseInt(role) });
};
