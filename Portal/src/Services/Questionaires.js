import Api from "./Api";

export const GetCurrentQuestionnaire = async () => {
    const response = await Api.get("/questionnaire/current");
    return response.data;
};

export const GetQuestionnaire = async (id) => {
    const response = await Api.get(`/questionnaire/${id}`);
    return response.data;
};

export const GetSubmittedQuestionnaires = async () => {
    const response = await Api.get("/questionnaire/submitted");
    return response.data;
};

export const SaveDraft = async (data) => {
    const response = await Api.post("/questionnaire/draft", data);
    return response.data;
};

export const UpdateDraft = async (id, data) => {
    const response = await Api.put(`/questionnaire/draft/${id}`, data);
    return response.data;
};

export const SubmitQuestionnaire = async (id) => {
    const response = await Api.post(`/questionnaire/submit/${id}`);
    return response.data;
};

export const DeleteDraft = async (id) => {
    const response = await Api.delete(`/questionnaire/${id}`);
    return response.data;
};