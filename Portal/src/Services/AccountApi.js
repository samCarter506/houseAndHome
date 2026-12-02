import Api from "./Api";

export const Login = async (credentials) => {

    const response = await Api.post(
        "/account/login",
        credentials
    );

    return response.data;

};

export const Register = async (user) => {

    const response = await Api.post(
        "/account/register",
        user
    );

    return response.data;

};

export const Logout = async () => {

    const response = await Api.post(
        "/account/logout"
    );

    return response.data;

};

export const Me = async () => {

    const response = await Api.get(
        "/account/me"
    );

    return response.data;

};

export const ForgotPassword = async (email) => {

    const response = await Api.post(
        "/account/forgot-password",
        { email }
    );

    return response.data;

};

export const ResetPassword = async (data) => {

    const response = await Api.post(
        "/account/reset-password",
        data
    );

    return response.data;

};

export const NewMessage = async (mail)=>{
    const response = await Api.post(
        "/account/message",
        mail
    );

    return response.data;
}
export const ChangePassword = async (passwordData) => {
    const response = await Api.post("/account/change-password", passwordData);
    return response.data;
};
