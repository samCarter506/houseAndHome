const express = require("express");
const router = express.Router();
const QuestionnaireController = require("../Controllers/ApplicationController");

const Authenticate = require("../middleware/JwtService");

// ======================================================
// CURRENT QUESTIONNAIRE
// ======================================================

router.get("/current",Authenticate,QuestionnaireController.GetCurrentQuestionnaire)

// ======================================================
// CREATE QUESTIONNAIRE / DRAFT
// ======================================================
      
    .post("/draft",Authenticate,QuestionnaireController.CreateQuestionnaire)

// ======================================================
// SUBMITTED QUESTIONNAIRES
// ======================================================

    .get("/submitted",Authenticate,QuestionnaireController.GetSubmittedQuestionnaires)

// ======================================================
// DASHBOARD
// ======================================================

    .get("/dashboard",Authenticate,QuestionnaireController.GetDashboard)

// ======================================================
// APPLICATIONS
// ======================================================

    .get("/applications",Authenticate,QuestionnaireController.GetApplications)
    .get("/admin/applications",Authenticate,QuestionnaireController.GetAdminApplications)
    .put("/admin/applications/:id/status",Authenticate,QuestionnaireController.UpdateApplicationStatus)

// ======================================================
// APPLICATIONS REQUIRING ACTION
// ======================================================

    .get("/action-required",Authenticate,QuestionnaireController.GetApplicationsRequiringAction)

// ======================================================
// PDF
// ======================================================

    .get("/export/pdf/:id",Authenticate,QuestionnaireController.ExportQuestionnairePDF)

// ======================================================
// UPDATE DRAFT
// ======================================================

.put(
    "/draft/:id",
    Authenticate,
    QuestionnaireController.UpdateDraft
)


// ======================================================
// SUBMIT QUESTIONNAIRE
// ======================================================

.post(
    "/submit/:id",
    Authenticate,
    QuestionnaireController.SubmitQuestionnaire
)


// ======================================================
// DELETE QUESTIONNAIRE
// ======================================================

.delete(
    "/:id",
    Authenticate,
    QuestionnaireController.DeleteQuestionnaire
)


// ======================================================
// APPLICATION REVIEW
// ======================================================

.put(
    "/:id/review",
    Authenticate,
    QuestionnaireController.StartReview
)


.put(
    "/:id/approve",
    Authenticate,
    QuestionnaireController.ApproveQuestionnaire
)


.put(
    "/:id/reject",
    Authenticate,
    QuestionnaireController.RejectQuestionnaire
)


// ======================================================
// GET SINGLE QUESTIONNAIRE
// IMPORTANT: KEEP THIS LAST
// ======================================================

.get(
    "/:id",
    Authenticate,
    QuestionnaireController.GetQuestionnaire
)

.get(
    "/action-required",
        Authenticate,
    QuestionnaireController.GetApplicationsRequiringAction
)

module.exports = router;
