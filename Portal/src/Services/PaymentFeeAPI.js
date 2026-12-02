import api from "./Api";

/*
==========================================================
PAYMENT FEES
==========================================================
*/

export const GetPaymentFees = async () => {

    const response =
        await api.get(
            "/payment-fees"
        );

    return response.data;
};


export const GetActivePaymentFees = async () => {

    const response =
        await api.get(
            "/payment-fees/active"
        );

    return response.data;
};


export const GetPaymentFee = async (
    feeId
) => {

    const response =
        await api.get(
            `/payment-fees/${feeId}`
        );

    return response.data;
};


/*
==========================================================
CREATE PAYMENT FEE
==========================================================
*/

export const CreatePaymentFee = async (
    data
) => {

    try {

        const response =
            await api.post(
                "/payment-fees",
                data
            );

        return response.data;

    } catch (error) {

        console.error(
            "CREATE PAYMENT FEE FAILED:"
        );

        console.error(
            "Status:",
            error?.response?.status
        );

        console.error(
            "Response:",
            error?.response?.data
        );

        console.error(
            "Message:",
            error?.message
        );

        throw error;
    }
};


/*
==========================================================
UPDATE PAYMENT FEE
==========================================================
*/

export const UpdatePaymentFee = async (
    feeId,
    data
) => {

    const response =
        await api.put(
            `/payment-fees/${feeId}`,
            data
        );

    return response.data;
};


/*
==========================================================
ACTIVATE / DEACTIVATE PAYMENT FEE
==========================================================
*/

export const UpdatePaymentFeeStatus = async (
    feeId,
    active
) => {

    const endpoint = active
        ? `/payment-fees/${feeId}/activate`
        : `/payment-fees/${feeId}/deactivate`;

    const response =
        await api.patch(
            endpoint
        );

    return response.data;
};


/*
==========================================================
DELETE PAYMENT FEE
==========================================================
*/

export const DeletePaymentFee = async (
    feeId
) => {

    const response =
        await api.delete(
            `/payment-fees/${feeId}`
        );

    return response.data;
};


/*
==========================================================
STRIPE CHECKOUT
==========================================================
*/

export const CreatePaymentCheckout = async (
    questionnaireId
) => {

    if (!questionnaireId) {

        throw new Error(
            "Questionnaire ID is required."
        );
    }

    const response =
        await api.post(
            "/payment/checkout",
            {
                questionnaireId
            }
        );

    return response.data;
};


/*
==========================================================
GET PAYMENT
==========================================================
*/

export const GetPayment = async (
    paymentId
) => {

    if (!paymentId) {

        throw new Error(
            "Payment ID is required."
        );
    }

    const response =
        await api.get(
            `/payment/${paymentId}`
        );

    return response.data;
};


/*
==========================================================
GET PAYMENT FOR QUESTIONNAIRE
==========================================================
*/

export const GetQuestionnairePayment = async (
    questionnaireId
) => {

    if (!questionnaireId) {

        throw new Error(
            "Questionnaire ID is required."
        );
    }

    const response =
        await api.get(
            `/payment/questionnaire/${questionnaireId}`
        );

    return response.data;
};
