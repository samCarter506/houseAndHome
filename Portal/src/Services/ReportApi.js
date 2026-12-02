import Api from "./Api";

export const GetReport = async ({ type, startDate, endDate } = {}) => {
    const response = await Api.get("/reports", {
        params: {
            type,
            ...(startDate ? { startDate } : {}),
            ...(endDate ? { endDate } : {})
        }
    });

    return response.data;
};
