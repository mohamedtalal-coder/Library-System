import apiClient from "../../../Common/utils/api";

export const getUsers = () => {
    return apiClient.get("/users");
};
