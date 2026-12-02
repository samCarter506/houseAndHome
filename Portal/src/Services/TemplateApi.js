import api from "./Api";


/*
==========================================================
QUESTIONNAIRE TEMPLATES
==========================================================
*/

export const GetTemplates = async () => {

    const response =
        await api.get(
            "/questionnaire/templates"
        );

    return response.data;
};


export const GetTemplate = async (
    id
) => {

    const response =
        await api.get(
            `/questionnaire/templates/${id}`
        );

    return response.data;
};


export const GetActiveTemplate = async () => {

    const response =
        await api.get(
            "/questionnaire/templates/active"
        );

    return response.data;
};


export const CreateTemplate = async (
    data
) => {

    const response =
        await api.post(
            "/questionnaire/templates",
            data
        );

    return response.data;
};


export const UpdateTemplate = async (
    id,
    data
) => {

    const response =
        await api.put(
            `/questionnaire/templates/${id}`,
            data
        );

    return response.data;
};


export const DeleteTemplate = async (
    id
) => {

    const response =
        await api.delete(
            `/questionnaire/templates/${id}`
        );

    return response.data;
};

