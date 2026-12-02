import Api from "./Api";

/**
 * Request a download URL for a completed house plan.
 * The backend verifies that the authenticated user owns the plan.
 */
export const DownloadHousePlan = async (housePlanId) => {
    const response = await Api.get(`/houseplan/${housePlanId}/download`);
    return response.data;
};
