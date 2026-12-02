import api from "./Api";
/*
==========================================================
APPLICATIONS
==========================================================
*/

export const GetSubmittedQuestionnaires = async ({
    page = 1,
    limit = 10,
    search = ""
} = {}) => {

    const response =
        await api.get(
            "/questionnaire/submitted",
            {
                params: {
                    page,
                    limit,
                    search
                }
            }
        );

    return response.data;
};


export const GetAdminApplications = async ({
    page = 1,
    limit = 10,
    search = "",
    status = "All"
} = {}) => {

    const response =
        await api.get(
            "/questionnaire/admin/applications",
            {
                params: {
                    page,
                    limit,
                    search,
                    status
                }
            }
        );

    return response.data;
};


export const GetApplicationsRequiringAction = async ({
    page = 1,
    limit = 10,
    search = "",
    status = "All"
} = {}) => {

    const response =
        await api.get(
            "/questionnaire/action-required",
            {
                params: {
                    page,
                    limit,
                    search,
                    status
                }
            }
        );

    return response.data;
};
/*
==========================================================
APPLICATION REVIEW
==========================================================
*/

export const StartReview = async (
    id
) => {

    const response =
        await api.put(
            `/questionnaire/${id}/review`
        );

    return response.data;
};


export const ApproveQuestionnaire = async (
    id
) => {

    const response =
        await api.put(
            `/questionnaire/${id}/approve`
        );

    return response.data;
};


export const RejectQuestionnaire = async (
    id
) => {

    const response =
        await api.put(
            `/questionnaire/${id}/reject`
        );

    return response.data;
};


export const UpdateApplicationStatus = async (
    id,
    status
) => {

    const response =
        await api.put(
            `/questionnaire/${id}/status`,
            {
                status
            }
        );

    return response.data;
};