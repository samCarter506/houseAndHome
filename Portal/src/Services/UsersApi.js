import Api from "./Api";

export const GetUsers = async () => {
    const response = await Api.get("/users");
    return response.data;
};

export const GetUser = async (id) => {
    const response = await Api.get(`/users/${id}`);
    return response.data;
};

export const CreateUser = async (user) => {
    const response = await Api.post("/users", user);
    return response.data;
};

export const UpdateUser = async (id, user) => {
    const response = await Api.put(`/users/${id}`, user);
    return response.data;
};

export const DeleteUser = async (id) => {
    const response = await Api.delete(`/users/${id}`);
    return response.data;
};

export const UpdateProfile = async (profile) => {
    const response = await Api.put("/users/profile", profile);
    return response.data;
};

export const ChangePassword = async (password) => {
    const response = await Api.put("/profile/change-password", password);
    return response.data;
};