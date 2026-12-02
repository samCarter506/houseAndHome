import api from "./Api";

/*
==========================================================
QUESTIONNAIRE SECTIONS
==========================================================
*/

export const GetSections = async (
    templateId
) => {

    const response =
        await api.get(
            `/questionnaire/sections/template/${templateId}`
        );

    return response.data;
};


export const CreateSection = async (
    data
) => {

    const response =
        await api.post(
            "/questionnaire/sections",
            data
        );

    return response.data;
};


export const UpdateSection = async (
    id,
    data
) => {

    const response =
        await api.put(
            `/questionnaire/sections/${id}`,
            data
        );

    return response.data;
};


export const DeleteSection = async (
    id
) => {

    const response =
        await api.delete(
            `/questionnaire/sections/${id}`
        );

    return response.data;
};
