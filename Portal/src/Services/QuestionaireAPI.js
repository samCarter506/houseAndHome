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
    return response.data;
};


export const CreateQuestion = async (
    data
) => {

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


/*
==========================================================
QUESTIONNAIRE PDF
==========================================================
*/

export const ExportQuestionnairePDF = async (
    id
) => {

    const response =
        await api.get(
            `/questionnaire/export/pdf/${id}`,
            {
                responseType: "blob"
            }
        );

    return response.data;
};


/*
==========================================================
QUESTIONNAIRE DASHBOARD
==========================================================
*/

export const GetQuestionnaireDashboard = async () => {

    const response =
        await api.get(
            "/questionnaire/dashboard"
        );

    return response.data;
};


/*
==========================================================
HOUSE PLAN WORKFLOW
==========================================================
*/


// --------------------------------------------------------
// GET APPROVED APPLICATIONS
// --------------------------------------------------------

export const GetApprovedApplications = async () => {

    const response =
        await api.get(
            "/houseplan/approved-applications"
        );

    return response.data;
};


// --------------------------------------------------------
// START HOUSE PLAN PROCESSING
// --------------------------------------------------------

export const StartHousePlan = async (
    questionnaireId
) => {

    if (!questionnaireId) {

        throw new Error(
            "Questionnaire ID is required."
        );
    }

    const response =
        await api.post(
            "/houseplan/start",
            {
                questionnaireId
            }
        );

    return response.data;
};


// --------------------------------------------------------
// GET PROCESSING HOUSE PLANS
// --------------------------------------------------------

export const GetProcessingHousePlans = async () => {

    const response =
        await api.get(
            "/houseplan/processing"
        );

    return response.data;
};


// --------------------------------------------------------
// UPLOAD HOUSE PLAN DESIGN
// --------------------------------------------------------


export const UploadHousePlanDesign = async (
    housePlanId,
    file
) => {
    if (!housePlanId) {
        throw new Error("House plan ID is required.");
    }

    if (!file) {
        throw new Error("House plan design file is required.");
    }

    try {
        // =================================================
        // STEP 1: REQUEST SIGNED CLOUDINARY UPLOAD DETAILS
        // =================================================

        const signatureResponse = await api.post(
            `/houseplan/${housePlanId}/upload-signature`
        );

        const signatureData =
            signatureResponse.data?.data ??
            signatureResponse.data;

        const {
            cloudName,
            apiKey,
            timestamp,
            folder,
            publicId,
            signature,
            resourceType = "auto"
        } = signatureData;

        if (
            !cloudName ||
            !apiKey ||
            !timestamp ||
            !folder ||
            !publicId ||
            !signature
        ) {
            throw new Error(
                "Invalid Cloudinary upload signature response."
            );
        }

        // =================================================
        // STEP 2: UPLOAD FILE DIRECTLY TO CLOUDINARY
        // =================================================

        const formData = new FormData();

        formData.append("file", file);
        formData.append("api_key", apiKey);
        formData.append("timestamp", timestamp);
        formData.append("folder", folder);
        formData.append("public_id", publicId);
        formData.append("signature", signature);

        const cloudinaryResponse = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
            {
                method: "POST",
                body: formData
            }
        );

        const cloudinaryResult =
            await cloudinaryResponse.json();

        if (!cloudinaryResponse.ok) {
            throw new Error(
                cloudinaryResult.error?.message ||
                "Cloudinary upload failed."
            );
        }

        if (
            !cloudinaryResult.public_id ||
            !cloudinaryResult.resource_type
        ) {
            throw new Error(
                "Cloudinary returned incomplete upload information."
            );
        }

        // =================================================
        // STEP 3: SAVE CLOUDINARY METADATA IN YOUR BACKEND
        // =================================================

        const response = await api.put(
            `/houseplan/${housePlanId}/upload`,
            {
                publicId: cloudinaryResult.public_id,
                resourceType: cloudinaryResult.resource_type,
                originalName: file.name
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data;

    } catch (error) {
        console.error(
            "UploadHousePlanDesign error:",
            error.response?.data || error.message
        );

        throw error;
    }
};


// --------------------------------------------------------
// GET COMPLETED HOUSE PLANS
// --------------------------------------------------------

export const GetCompletedHousePlans = async () => {

    const response =
        await api.get(
            "/houseplan/completed"
        );

    return response.data;
};


// --------------------------------------------------------
// GET HOUSE PLAN BY QUESTIONNAIRE
// --------------------------------------------------------

export const GetHousePlan = async (
    questionnaireId
) => {

    if (!questionnaireId) {

        throw new Error(
            "Questionnaire ID is required."
        );
    }

    const response =
        await api.get(
            `/houseplan/questionnaire/${questionnaireId}`
        );

    return response.data;
};


// --------------------------------------------------------
// GET HOUSE PLAN BY ID
// --------------------------------------------------------

export const GetHousePlanById = async (
    housePlanId
) => {

    if (!housePlanId) {

        throw new Error(
            "House plan ID is required."
        );
    }

    const response =
        await api.get(
            `/houseplan/${housePlanId}`
        );

    return response.data;
};


// --------------------------------------------------------
// GET ALL HOUSE PLANS
// --------------------------------------------------------

export const GetHousePlans = async () => {

    const response =
        await api.get(
            "/houseplan"
        );

    return response.data;
};


// --------------------------------------------------------
// DELETE HOUSE PLAN
// --------------------------------------------------------

export const DeleteHousePlan = async (
    housePlanId
) => {

    const response =
        await api.delete(
            `/houseplan/${housePlanId}`
        );

    return response.data;
};

export const ReviewQuestionnaire = async (id, status) => {

    try {

        if (!id) {
            throw new Error("Questionnaire ID is required.");
        }

        const response = await api.put(
            `/questionnaire/${id}/review`,
            {
                status
            }
        );

        return response.data;

    } catch (error) {

        console.error(
            "ReviewQuestionnaire API error:",
            error
        );

        throw error;
    }
};