import api from "./Api";



/*
==========================================================
GET ALL PAYMENTS (ADMIN)
GET /api/payment/all
==========================================================
*/

export const GetAllPayments = async ({
    page = 1,
    limit = 10,
    status = "ALL",
    search = "",
    startDate = "",
    endDate = ""
} = {}) => {

    const response = await api.get(
        "/payment/all",
        {
            params: {
                page,
                limit,
                status,
                search,
                ...(startDate && { startDate }),
                ...(endDate && { endDate })
            }
        }
    );

    return response.data;
};

export const GetActivePaymentFees = async () => {
    const response = await api.get(
        "/client/payment-fees/active"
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
STRIPE PAYMENT
==========================================================
*/


// --------------------------------------------------------
// CREATE STRIPE CHECKOUT
// POST /api/payment/create/:questionnaireId
// --------------------------------------------------------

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
            `/payment/create/${questionnaireId}`
        );

    return response.data;
};


// --------------------------------------------------------
// GET PAYMENT
// GET /api/payment/:id
// --------------------------------------------------------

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


// --------------------------------------------------------
// GET PAYMENT FOR QUESTIONNAIRE
// GET /api/payment/questionnaire/:questionnaireId
// --------------------------------------------------------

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
export const GetPaymentBySession = async (
    sessionId
) => {

    if (!sessionId) {
        throw new Error(
            "Stripe session ID is required."
        );
    }

    const response = await api.get(
        `/payment/session/${sessionId}`
    );

    return response.data;
};
