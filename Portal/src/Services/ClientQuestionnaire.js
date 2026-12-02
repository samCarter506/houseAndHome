import api from "./Api";
/*
==========================================================
CLIENT QUESTIONNAIRE
==========================================================
*/

export const GetCurrentQuestionnaire = async () => {

    const response =
        await api.get(
            "/questionnaire/current"
        );

    return response.data;
};


export const CreateQuestionnaire = async () => {

    const response =
        await api.post(
            "/questionnaire/draft"
        );

    return response.data;
};


export const UpdateDraft = async (
    id,
    {
        currentStep,
        data
    }
) => {

    const response =
        await api.put(
            `/questionnaire/draft/${id}`,
            {
                currentStep,
                data
            }
        );

    return response.data;
};


export const GetQuestionnaire = async (
    id
) => {

    const response =
        await api.get(
            `/questionnaire/${id}`
        );

    return response.data;
};


export const SubmitQuestionnaire = async (
    id
) => {

    const response =
        await api.post(
            `/questionnaire/submit/${id}`
        );

    return response.data;
};


export const DeleteQuestionnaire = async (
    id
) => {

    const response =
        await api.delete(
            `/questionnaire/${id}`
        );

    return response.data;
};

