import api from "./Api";
/*
==========================================================
QUESTIONNAIRE QUESTIONS
==========================================================
*/

export const GetQuestions = async (
    sectionId
) => {

    if (!sectionId) {

        return {
            success: true,
            data: []
        };
    }

   
    const response =
        await api.get(
            `/questionnaire/questions/section/${sectionId}`
        );
 console.log(response)
    return response.data;
};


export const CreateQuestion = async (
    data
) => {

    console.log(data)
    const response =
        await api.post(
            "/questionnaire/questions",
            data
        );

    return response.data;
};


export const UpdateQuestion = async (
    id,
    data
) => {

    const response =
        await api.put(
            `/questionnaire/questions/${id}`,
            data
        );

    return response.data;
};


export const DeleteQuestion = async (
    id
) => {

    const response =
        await api.delete(
            `/questionnaire/questions/${id}`
        );

    return response.data;
};
