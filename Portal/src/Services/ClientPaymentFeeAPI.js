import api from "./Api";


// ======================================================
// CLIENT PAYMENT FEE API
// ======================================================

export const GetApplicationFee = async () => {

    return await api.get(
        "/client/payment-fees/application"
    );

};