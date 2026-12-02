import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./QuestionairePage.css";

import {
    Box,
    Container,
    Paper,
    Stack,
    CircularProgress,
    Typography,
    Alert,
    Button,
    Chip
} from "@mui/material";

import SectionHeader
    from "../../Components/Client/Questionnaire/SectionHeader";

import ProgressBar
    from "../../Components/Client/Questionnaire/ProgressBar";

import QuestionRenderer
    from "../../Components/Client/Questionnaire/QuestionRenderer";

import NavigationButtons
    from "../../Components/Client/Questionnaire/NavigationButtons";

import ValidationMessage
    from "../../Components/Client/Questionnaire/ValidationMessage";

import SaveDraftDialog
    from "../../Components/Client/Questionnaire/SaveDraftDialog";

import * as QuestionnaireApi
    from "../../Services/QuestionaireAPI";

import * as AccountApi
    from "../../Services/AccountApi";


export default function QuestionnairePage() {

    const navigate = useNavigate();


    // =========================================================
    // STATE
    // =========================================================

    const [sections, setSections] = useState([]);
    const [questions, setQuestions] = useState([]);

    const [currentSection, setCurrentSection] = useState(0);

    const [answers, setAnswers] = useState({});

    const [questionnaireId, setQuestionnaireId] =
        useState(null);

    const [currentUser, setCurrentUser] =
        useState(null);

    const [template, setTemplate] =
        useState(null);

    const [questionnaireStatus, setQuestionnaireStatus] =
        useState("Draft");

    const [paymentStatus, setPaymentStatus] =
        useState("PENDING");

    const [loading, setLoading] =
        useState(true);

    const [questionsLoading, setQuestionsLoading] =
        useState(false);

    const [saving, setSaving] =
        useState(false);

    const [submitting, setSubmitting] =
        useState(false);

    const [validationError, setValidationError] =
        useState("");

    const [draftSaved, setDraftSaved] =
        useState(false);

    const [applicationSubmitted, setApplicationSubmitted] =
        useState(false);

    const [error, setError] =
        useState("");

    const [lastSavedAt, setLastSavedAt] =
        useState(null);

    const [autoSaving, setAutoSaving] =
        useState(false);


    // =========================================================
    // INITIALISE
    // =========================================================

    useEffect(() => {
        InitialiseQuestionnaire();
    }, []);


    // =========================================================
    // LOAD QUESTIONS WHEN SECTION CHANGES
    // =========================================================

    useEffect(() => {

        if (!sections.length) {
            return;
        }

        const section =
            sections[currentSection];

        if (!section?._id) {
            setQuestions([]);
            return;
        }

        LoadQuestions(section._id);

    }, [
        sections,
        currentSection
    ]);


    // =========================================================
    // AUTO SAVE
    // ONLY SAVE WHILE APPLICATION IS A DRAFT
    // =========================================================

    useEffect(() => {

        if (!questionnaireId) {
            return;
        }

        if (questionnaireStatus !== "Draft") {
            return;
        }

        if (
            !answers ||
            Object.keys(answers).length === 0
        ) {
            return;
        }

        const timer =
            setTimeout(() => {
                AutoSaveDraft();
            }, 1500);

        return () =>
            clearTimeout(timer);

    }, [
        answers,
        currentSection,
        questionnaireId,
        questionnaireStatus
    ]);


    // =========================================================
    // POPULATE USER DETAILS
    // =========================================================

    useEffect(() => {

        if (
            !currentUser ||
            !questions.length
        ) {
            return;
        }

        PopulateUserDetails(
            currentUser,
            questions
        );

    }, [
        currentUser,
        questions
    ]);


    // =========================================================
    // INITIALISE QUESTIONNAIRE
    // =========================================================

    async function InitialiseQuestionnaire() {

        try {

            setLoading(true);
            setError("");

            await LoadCurrentUser();

            const existing =
                await LoadExistingQuestionnaire();

            await LoadSections();


            // =================================================
            // NO APPLICATION
            // =================================================

            if (!existing) {

                await CreateNewQuestionnaire();

                return;
            }


            const status =
                existing.Status || "Draft";

            const payment =
                existing.PaymentStatus ||
                "PENDING";


            setQuestionnaireStatus(status);
            setPaymentStatus(payment);


            console.log(
                "Existing application status:",
                status
            );

            console.log(
                "Existing payment status:",
                payment
            );


            // =================================================
            // REJECTED
            // =================================================

            if (status === "Rejected") {

                console.log(
                    "Application was rejected."
                );

                return;
            }


            // =================================================
            // DRAFT
            // =================================================

            if (status === "Draft") {

                console.log(
                    "Continuing existing draft."
                );

                return;
            }


            // =================================================
            // SUBMITTED
            // =================================================

            if (status === "Submitted") {

                console.log(
                    "Application submitted."
                );

                return;
            }


            // =================================================
            // UNDER REVIEW
            // =================================================

            if (status === "Under Review") {

                console.log(
                    "Application is under review."
                );

                return;
            }


            // =================================================
            // APPROVED
            // =================================================

            if (status === "Approved") {

                console.log(
                    "Application approved."
                );

                return;
            }


            // =================================================
            // PROCESSING
            // =================================================

            if (status === "Processing") {

                console.log(
                    "House plan is being prepared."
                );

                return;
            }


            // =================================================
            // COMPLETED
            // =================================================

            if (status === "Completed") {

                console.log(
                    "House plan completed."
                );

                return;
            }

        }
        catch (err) {

            console.error(
                "Failed to initialise questionnaire:",
                err
            );

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load questionnaire."
            );

        }
        finally {

            setLoading(false);

        }
    }


    // =========================================================
    // LOAD CURRENT USER
    // =========================================================

    async function LoadCurrentUser() {

        try {

            const response =
                await AccountApi.Me();

            const user =
                response?.user ||
                response?.data?.user ||
                response?.data ||
                response;

            if (!user) {
                return null;
            }

            setCurrentUser(user);

            return user;

        }
        catch (err) {

            console.error(
                "Failed to load current user:",
                err
            );

            return null;
        }
    }


    // =========================================================
    // LOAD EXISTING QUESTIONNAIRE
    // =========================================================

    async function LoadExistingQuestionnaire() {

        try {

            const response =
                await QuestionnaireApi.GetCurrentQuestionnaire();

            const questionnaire =
                response?.questionnaire ||
                response?.data?.questionnaire ||
                response?.data ||
                response;


            if (
                !questionnaire ||
                !questionnaire._id
            ) {

                setQuestionnaireId(null);

                return null;
            }


            setQuestionnaireId(
                questionnaire._id
            );


            // -------------------------------------------------
            // RESTORE STATUS
            // -------------------------------------------------

            setQuestionnaireStatus(
                questionnaire.Status ||
                "Draft"
            );


            setPaymentStatus(
                questionnaire.PaymentStatus ||
                "PENDING"
            );


            // -------------------------------------------------
            // RESTORE ANSWERS
            // -------------------------------------------------

            const savedAnswers =
                questionnaire.Answers ||
                questionnaire.answers ||
                questionnaire.Data ||
                questionnaire.data;


            if (
                savedAnswers &&
                typeof savedAnswers === "object" &&
                !Array.isArray(savedAnswers)
            ) {

                setAnswers(savedAnswers);

            }


            // -------------------------------------------------
            // RESTORE CURRENT SECTION
            // -------------------------------------------------

            const savedStep =
                questionnaire.CurrentStep ??
                questionnaire.currentStep;


            if (
                savedStep !== undefined &&
                savedStep !== null
            ) {

                const step =
                    Number(savedStep);

                if (
                    Number.isInteger(step) &&
                    step >= 0
                ) {

                    setCurrentSection(step);

                }
            }


            return questionnaire;

        }
        catch (err) {

            if (
                err?.response?.status === 404
            ) {

                return null;
            }


            console.error(
                "Failed to load existing questionnaire:",
                err
            );

            return null;
        }
    }


    // =========================================================
    // LOAD TEMPLATE + SECTIONS
    // =========================================================

    async function LoadSections() {

        const templateResponse =
            await QuestionnaireApi.GetActiveTemplate();

        const activeTemplate =
            templateResponse?.data ||
            templateResponse;


        if (
            !activeTemplate ||
            !activeTemplate._id
        ) {

            throw new Error(
                "No active questionnaire template was found."
            );
        }


        setTemplate(activeTemplate);


        const sectionResponse =
            await QuestionnaireApi.GetSections(
                activeTemplate._id
            );


        const sectionData =
            sectionResponse?.data ||
            sectionResponse ||
            [];


        if (!Array.isArray(sectionData)) {

            throw new Error(
                "Invalid sections response from the server."
            );
        }


        setSections(sectionData);


        setCurrentSection(previous => {

            if (
                previous < 0 ||
                previous >= sectionData.length
            ) {

                return 0;
            }

            return previous;
        });
    }


    // =========================================================
    // LOAD QUESTIONS
    // =========================================================

    async function LoadQuestions(sectionId) {

        if (!sectionId) {

            setQuestions([]);

            return;
        }


        try {

            setQuestionsLoading(true);

            setValidationError("");


            const response =
                await QuestionnaireApi.GetQuestions(
                    sectionId
                );


            const questionData =
                response?.data ||
                response ||
                [];


            if (!Array.isArray(questionData)) {

                setQuestions([]);

                return;
            }


            setQuestions(questionData);

        }
        catch (err) {

            console.error(
                "Failed to load questions:",
                err
            );


            setQuestions([]);


            setValidationError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load the questions for this section."
            );

        }
        finally {

            setQuestionsLoading(false);
        }
    }


    // =========================================================
    // POPULATE USER DETAILS
    // =========================================================

    function PopulateUserDetails(
        user,
        questionData
    ) {

        if (
            !user ||
            !Array.isArray(questionData) ||
            !questionData.length
        ) {

            return;
        }


        const fullName = [
            user.FirstName,
            user.LastName
        ]
            .filter(Boolean)
            .join(" ");


        const email =
            user.Email ||
            user.UserID ||
            "";


        const phoneNumber =
            user.PhoneNumber ||
            "";


        setAnswers(previous => {

            const updated = {
                ...previous
            };


            questionData.forEach(question => {

                const fieldName =
                    question.FieldName;


                if (!fieldName) {
                    return;
                }


                const normalized =
                    String(fieldName)
                        .replace(/[\s_-]/g, "")
                        .toLowerCase();


                const hasExistingValue =
                    IsAnswered(
                        previous[fieldName]
                    );


                if (hasExistingValue) {
                    return;
                }


                if (
                    normalized === "fullname" ||
                    normalized === "name" ||
                    normalized === "customername" ||
                    normalized === "clientname" ||
                    normalized === "applicantname"
                ) {

                    updated[fieldName] =
                        fullName;

                }
                else if (
                    normalized === "email" ||
                    normalized === "emailaddress" ||
                    normalized === "useremail" ||
                    normalized === "applicantemail"
                ) {

                    updated[fieldName] =
                        email;

                }
                else if (
                    normalized === "phone" ||
                    normalized === "phonenumber" ||
                    normalized === "cellphone" ||
                    normalized === "cellnumber" ||
                    normalized === "mobile" ||
                    normalized === "mobilenumber" ||
                    normalized === "contactnumber" ||
                    normalized === "contactphone"
                ) {

                    updated[fieldName] =
                        phoneNumber;
                }

            });


            return updated;
        });
    }


    // =========================================================
    // CHECK WHETHER VALUE IS ANSWERED
    // =========================================================

    function IsAnswered(value) {

        if (
            value === null ||
            value === undefined
        ) {

            return false;
        }


        if (typeof value === "string") {

            return value.trim() !== "";
        }


        if (Array.isArray(value)) {

            return value.length > 0;
        }


        if (
            typeof value === "object"
        ) {

            return Object.keys(value).length > 0;
        }


        if (typeof value === "boolean") {

            return true;
        }


        if (typeof value === "number") {

            return true;
        }


        return true;
    }


    // =========================================================
    // ANSWER CHANGE
    // =========================================================

    function HandleAnswerChange(
        fieldName,
        value
    ) {

        if (
            questionnaireStatus !== "Draft"
        ) {

            return;
        }


        console.log(
            "Answer changed:",
            fieldName,
            value
        );


        setAnswers(previous => ({
            ...previous,
            [fieldName]: value
        }));


        if (validationError) {

            setValidationError("");
        }
    }


    // =========================================================
    // VALIDATE CURRENT SECTION
    // =========================================================

    function ValidateCurrentSection() {

        if (!questions.length) {

            return true;
        }


        const missingQuestion =
            questions.find(question => {

                if (
                    question.Required !== true &&
                    question.Required !== 1 &&
                    question.Required !== "true" &&
                    question.Required !== "1"
                ) {

                    return false;
                }


                if (!question.FieldName) {

                    return false;
                }


                const value =
                    answers[question.FieldName];


                return !IsAnswered(value);

            });


        if (missingQuestion) {

            setValidationError(
                `${missingQuestion.Label || "This question"} is required.`
            );

            return false;
        }


        setValidationError("");

        return true;
    }


    // =========================================================
    // PREVIOUS
    // =========================================================

    function HandlePrevious() {

        setValidationError("");


        if (currentSection > 0) {

            setCurrentSection(
                previous =>
                    previous - 1
            );
        }
    }


    // =========================================================
    // NEXT
    // =========================================================

    async function HandleNext() {

        if (
            questionnaireStatus !== "Draft"
        ) {

            return;
        }


        const isValid =
            ValidateCurrentSection();


        if (!isValid) {

            return;
        }


        setValidationError("");


        // -----------------------------------------------------
        // SAVE BEFORE MOVING
        // -----------------------------------------------------

        if (questionnaireId) {

            try {

                await QuestionnaireApi.UpdateDraft(
                    questionnaireId,
                    {
                        currentStep:
                            currentSection + 1,

                        section:
                            sections[
                                currentSection
                            ]?._id || null,

                        data:
                            answers
                    }
                );

            }
            catch (err) {

                console.error(
                    "Failed to save before next section:",
                    err
                );
            }
        }


        // -----------------------------------------------------
        // NEXT SECTION
        // -----------------------------------------------------

        if (
            currentSection <
            sections.length - 1
        ) {

            setCurrentSection(
                previous =>
                    previous + 1
            );

            return;
        }


        // -----------------------------------------------------
        // LAST SECTION
        // -----------------------------------------------------

        await HandleSubmit();
    }


    // =========================================================
    // CREATE QUESTIONNAIRE
    // =========================================================

    async function CreateNewQuestionnaire() {

        try {

            const response =
                await QuestionnaireApi.CreateQuestionnaire();


            const questionnaire =
                response?.questionnaire ||
                response?.data?.questionnaire ||
                response?.data ||
                response;


            if (
                !questionnaire ||
                !questionnaire._id
            ) {

                throw new Error(
                    "The server did not return a questionnaire ID."
                );
            }


            setQuestionnaireId(
                questionnaire._id
            );


            setQuestionnaireStatus(
                questionnaire.Status ||
                "Draft"
            );


            setPaymentStatus(
                questionnaire.PaymentStatus ||
                "PENDING"
            );


            return questionnaire._id;

        }
        catch (err) {

            console.error(
                "Failed to create questionnaire:",
                err
            );


            if (
                err?.response?.status === 409
            ) {

                const existing =
                    err?.response?.data?.questionnaire;


                if (existing?._id) {

                    setQuestionnaireId(
                        existing._id
                    );


                    setQuestionnaireStatus(
                        existing.Status ||
                        "Draft"
                    );


                    setPaymentStatus(
                        existing.PaymentStatus ||
                        "PENDING"
                    );


                    return existing._id;
                }


                throw new Error(
                    err?.response?.data?.message ||
                    "You already have an application."
                );
            }


            throw err;
        }
    }


    // =========================================================
    // AUTO SAVE
    // =========================================================

    async function AutoSaveDraft() {

        if (
            autoSaving ||
            !questionnaireId ||
            questionnaireStatus !== "Draft"
        ) {

            return;
        }


        try {

            setAutoSaving(true);


            await QuestionnaireApi.UpdateDraft(
                questionnaireId,
                {
                    currentStep:
                        currentSection,

                    section:
                        sections[
                            currentSection
                        ]?._id || null,

                    data:
                        answers
                }
            );


            setLastSavedAt(
                new Date()
            );

        }
        catch (err) {

            console.error(
                "Autosave failed:",
                err
            );

        }
        finally {

            setAutoSaving(false);
        }
    }


    // =========================================================
    // SAVE DRAFT
    // =========================================================

    async function HandleSaveDraft() {

        if (
            saving ||
            questionnaireStatus !== "Draft"
        ) {

            return;
        }


        try {

            setSaving(true);

            setValidationError("");


            let id =
                questionnaireId;


            if (!id) {

                id =
                    await CreateNewQuestionnaire();
            }


            await QuestionnaireApi.UpdateDraft(
                id,
                {
                    currentStep:
                        currentSection,

                    section:
                        sections[
                            currentSection
                        ]?._id || null,

                    data:
                        answers
                }
            );


            setLastSavedAt(
                new Date()
            );


            setDraftSaved(true);

        }
        catch (err) {

            console.error(
                "Failed to save draft:",
                err
            );


            setValidationError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to save your draft."
            );

        }
        finally {

            setSaving(false);
        }
    }


    // =========================================================
    // SUBMIT
    // =========================================================

    async function HandleSubmit() {

        if (
            !questionnaireId ||
            submitting ||
            questionnaireStatus !== "Draft"
        ) {

            return;
        }


        try {

            setSubmitting(true);

            setValidationError("");


            // -------------------------------------------------
            // SAVE FINAL ANSWERS
            // -------------------------------------------------

            await QuestionnaireApi.UpdateDraft(
                questionnaireId,
                {
                    currentStep:
                        currentSection,

                    data:
                        answers
                }
            );


            // -------------------------------------------------
            // SUBMIT APPLICATION
            // -------------------------------------------------

            await QuestionnaireApi.SubmitQuestionnaire(
                questionnaireId
            );


            // -------------------------------------------------
            // UPDATE LOCAL STATE
            // -------------------------------------------------

            setQuestionnaireStatus(
                "Submitted"
            );

            setPaymentStatus(
                "PENDING"
            );

            setLastSavedAt(
                new Date()
            );

            setApplicationSubmitted(
                true
            );

        }
        catch (err) {

            console.error(
                "Failed to submit questionnaire:",
                err
            );


            setValidationError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to submit your application. Please try again."
            );

        }
        finally {

            setSubmitting(false);
        }
    }


    // =========================================================
    // RETRY
    // =========================================================

    async function HandleRetry() {

        setError("");

        setLoading(true);

        setQuestions([]);

        setCurrentSection(0);


        try {

            await InitialiseQuestionnaire();

        }
        catch (err) {

            console.error(err);

        }
        finally {

            setLoading(false);
        }
    }


    // =========================================================
    // STATUS HELPERS
    // =========================================================

    function GetStatusMessage() {

        switch (questionnaireStatus) {

            case "Submitted":

                if (
                    paymentStatus !== "SUCCEEDED"
                ) {

                    return {
                        severity: "warning",
                        title:
                            "Application Submitted — Payment Required",
                        message:
                            "Your application has been submitted successfully. Please complete the application fee payment before your application can be reviewed."
                    };
                }

                return {
                    severity: "info",
                    title:
                        "Application Submitted",
                    message:
                        "Your payment has been received. Your application is waiting for administrative review."
                };


            case "Under Review":

                return {
                    severity: "info",
                    title:
                        "Application Under Review",
                    message:
                        "Your application has been received and is currently being reviewed by our administration team."
                };


            case "Approved":

                return {
                    severity: "success",
                    title:
                        "Application Approved",
                    message:
                        "Your application has been approved. Your house plan can now proceed to the architectural processing stage."
                };


            case "Processing":

                return {
                    severity: "info",
                    title:
                        "House Plan In Progress",
                    message:
                        "Your application has been approved. The architect is currently preparing your house plan."
                };


            case "Completed":

                return {
                    severity: "success",
                    title:
                        "House Plan Completed",
                    message:
                        "Your house plan has been completed and is available to view."
                };


            case "Rejected":

                return {
                    severity: "error",
                    title:
                        "Application Rejected",
                    message:
                        "Your application has been rejected. Please review the information provided by the administration team."
                };


            default:

                return null;
        }
    }


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (

            <Box className="questionnaire-page questionnaire-page--centered">

                <Stack
                    className="questionnaire-state"
                    spacing={2}
                    alignItems="center"
                >

                    <CircularProgress size={42} />

                    <Typography
                        variant="body1"
                        color="text.secondary"
                    >
                        Loading questionnaire...
                    </Typography>

                </Stack>

            </Box>
        );
    }


    // =========================================================
    // ERROR
    // =========================================================

    if (error) {

        return (

            <Box className="questionnaire-page questionnaire-page--centered">

                <Container maxWidth="sm">

                    <Paper
                        className="questionnaire-state-card"
                        elevation={0}
                    >

                        <Alert
                            severity="error"
                            className="questionnaire-alert"
                        >
                            {error}
                        </Alert>


                        <Button
                            variant="contained"
                            onClick={HandleRetry}
                            className="questionnaire-primary-button"
                        >
                            Try Again
                        </Button>

                    </Paper>

                </Container>

            </Box>
        );
    }


    // =========================================================
    // EXISTING APPLICATION STATUS SCREEN
    // =========================================================

    const statusMessage =
        GetStatusMessage();


    if (
        questionnaireStatus !== "Draft" &&
        statusMessage
    ) {

        return (

            <Box className="questionnaire-page">

                <Container
                    maxWidth="md"
                    className="questionnaire-container"
                >

                    <Paper
                        className="questionnaire-card"
                        elevation={0}
                    >

                        <header className="questionnaire-hero">

                            <div className="questionnaire-hero-content">

                                <span className="questionnaire-eyebrow">
                                    Application
                                </span>

                                <Typography
                                    component="h1"
                                    variant="h3"
                                    className="questionnaire-title"
                                >
                                    {template?.Name ||
                                        "House Application"}
                                </Typography>

                            </div>

                            <Chip
                                label={
                                    questionnaireStatus
                                }
                                color={
                                    questionnaireStatus === "Rejected"
                                        ? "error"
                                        : questionnaireStatus === "Completed"
                                            ? "success"
                                            : questionnaireStatus === "Approved"
                                                ? "success"
                                                : "primary"
                                }
                            />

                        </header>


                        <Box
                            sx={{
                                p: {
                                    xs: 3,
                                    md: 5
                                }
                            }}
                        >

                            <Alert
                                severity={
                                    statusMessage.severity
                                }
                                sx={{
                                    mb: 4
                                }}
                            >

                                <Typography
                                    fontWeight={700}
                                    sx={{
                                        mb: 0.5
                                    }}
                                >
                                    {statusMessage.title}
                                </Typography>

                                {statusMessage.message}

                            </Alert>


                            {/* =================================================
                                PAYMENT REQUIRED
                            ================================================= */}

                            {questionnaireStatus === "Submitted" &&
                                paymentStatus !== "SUCCEEDED" && (

                                    <Stack
                                        spacing={2}
                                        alignItems="center"
                                    >

                                        <Typography
                                            textAlign="center"
                                            color="text.secondary"
                                        >
                                            Your application cannot move to
                                            administrative review until the
                                            application fee has been paid.
                                        </Typography>


                                        <Button
                                            variant="contained"
                                            size="large"
                                            onClick={() =>
                                                navigate(
                                                    `/client/payment/${questionnaireId}`
                                                )
                                            }
                                        >
                                            Pay Application Fee
                                        </Button>

                                    </Stack>
                                )}


                            {/* =================================================
                                PAYMENT COMPLETE
                            ================================================= */}

                            {questionnaireStatus === "Submitted" &&
                                paymentStatus === "SUCCEEDED" && (

                                    <Stack
                                        spacing={2}
                                        alignItems="center"
                                    >

                                        <Typography
                                            textAlign="center"
                                            color="text.secondary"
                                        >
                                            Payment completed successfully.
                                            Your application is now waiting
                                            for administrative review.
                                        </Typography>

                                    </Stack>
                                )}


                            {/* =================================================
                                PROCESSING
                            ================================================= */}

                            {questionnaireStatus === "Processing" && (

                                <Stack
                                    spacing={2}
                                    alignItems="center"
                                >

                                    <CircularProgress />

                                    <Typography
                                        textAlign="center"
                                        fontWeight={600}
                                    >
                                        Your architect is preparing your
                                        house plan.
                                    </Typography>

                                    <Typography
                                        textAlign="center"
                                        color="text.secondary"
                                    >
                                        The application will remain in
                                        processing until the design has been
                                        completed and uploaded.
                                    </Typography>

                                </Stack>
                            )}


                            {/* =================================================
                                COMPLETED
                            ================================================= */}

                            {questionnaireStatus === "Completed" && (

                                <Stack
                                    spacing={2}
                                    alignItems="center"
                                >

                                    <Typography
                                        textAlign="center"
                                        color="text.secondary"
                                    >
                                        Your completed house plan is ready
                                        to view.
                                    </Typography>


                                    <Button
                                        variant="contained"
                                        size="large"
                                        onClick={() =>
                                            navigate(
                                                `/client/house-plan/${questionnaireId}`
                                            )
                                        }
                                    >
                                        View House Plan
                                    </Button>

                                </Stack>
                            )}


                            {/* =================================================
                                APPROVED
                            ================================================= */}

                            {questionnaireStatus === "Approved" && (

                                <Typography
                                    textAlign="center"
                                    color="text.secondary"
                                >
                                    Your application has been approved and
                                    is ready for house-plan processing.
                                </Typography>
                            )}

                        </Box>

                    </Paper>

                </Container>

            </Box>
        );
    }


    // =========================================================
    // NO SECTIONS
    // =========================================================

    if (!sections.length) {

        return (

            <Box className="questionnaire-page questionnaire-page--centered">

                <Container maxWidth="sm">

                    <Paper
                        className="questionnaire-state-card"
                        elevation={0}
                    >

                        <div className="questionnaire-empty-icon">
                            ?
                        </div>


                        <Typography
                            variant="h5"
                            fontWeight={800}
                            className="questionnaire-state-title"
                        >
                            No questionnaire found
                        </Typography>


                        <Typography
                            color="text.secondary"
                            textAlign="center"
                            className="questionnaire-state-text"
                        >
                            There is currently no active questionnaire
                            available.
                        </Typography>


                        <Button
                            variant="contained"
                            onClick={HandleRetry}
                            className="questionnaire-primary-button"
                        >
                            Refresh
                        </Button>

                    </Paper>

                </Container>

            </Box>
        );
    }


    // =========================================================
    // CURRENT SECTION
    // =========================================================

    const currentSectionData =
        sections[currentSection];


    if (!currentSectionData) {

        return (

            <Box className="questionnaire-page questionnaire-page--centered">

                <Container maxWidth="md">

                    <Alert severity="error">
                        The current questionnaire section could not be found.
                    </Alert>

                </Container>

            </Box>
        );
    }


    // =========================================================
    // MAIN PAGE
    // =========================================================

    const isLastSection =
        currentSection === sections.length - 1;


    return (

        <Box className="questionnaire-page">

            <Container
                maxWidth="lg"
                className="questionnaire-container"
            >

                <Paper
                    className="questionnaire-card"
                    elevation={0}
                >

                    {/* HERO / HEADER */}

                    <header className="questionnaire-hero">

                        <div className="questionnaire-hero-content">

                            <span className="questionnaire-eyebrow">
                                Application
                            </span>


                            <Typography
                                component="h1"
                                variant="h3"
                                className="questionnaire-title"
                            >
                                {template?.Name ||
                                    "Questionnaire"}
                            </Typography>


                            {template?.Description && (

                                <Typography
                                    className="questionnaire-description"
                                >
                                    {template.Description}
                                </Typography>

                            )}

                        </div>


                        <div
                            className="questionnaire-save-status"
                            aria-live="polite"
                        >

                            {autoSaving ? (

                                <>

                                    <span className="questionnaire-status-dot questionnaire-status-dot--saving" />

                                    Saving...

                                </>

                            ) : lastSavedAt ? (

                                <>

                                    <span className="questionnaire-status-dot questionnaire-status-dot--saved" />

                                    Saved

                                </>

                            ) : (

                                <>

                                    <span className="questionnaire-status-dot" />

                                    Draft

                                </>

                            )}

                        </div>

                    </header>


                    {/* PROGRESS */}

                    <section
                        className="questionnaire-progress-section"
                    >

                        <SectionHeader
                            section={currentSectionData}
                            currentSection={currentSection}
                            totalSections={sections.length}
                        />


                        <ProgressBar
                            currentStep={currentSection}
                            totalSteps={sections.length}
                        />

                    </section>


                    {/* QUESTIONS */}

                    <main className="questionnaire-content">

                        <ValidationMessage
                            open={Boolean(validationError)}
                            message={validationError}
                        />


                        {questionsLoading ? (

                            <div className="questionnaire-loading">

                                <CircularProgress size={34} />

                                <Typography
                                    color="text.secondary"
                                >
                                    Loading questions...
                                </Typography>

                            </div>

                        ) : questions.length === 0 ? (

                            <Alert
                                severity="info"
                                className="questionnaire-alert"
                            >
                                There are no questions in this section.
                            </Alert>

                        ) : (

                            <div className="questionnaire-questions">

                                {questions.map(
                                    (question, index) => (

                                        <div
                                            className="questionnaire-question"
                                            key={
                                                question._id ||
                                                question.FieldName ||
                                                index
                                            }
                                        >

                                            <div className="questionnaire-question-number">
                                                {String(
                                                    index + 1
                                                ).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </div>


                                            <div className="questionnaire-question-body">

                                                <QuestionRenderer
                                                    question={
                                                        question
                                                    }

                                                    value={
                                                        answers[
                                                            question.FieldName
                                                        ] ?? ""
                                                    }

                                                    onChange={
                                                        HandleAnswerChange
                                                    }
                                                />

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        )}

                    </main>


                    {/* NAVIGATION */}

                    <footer className="questionnaire-footer">

                        <NavigationButtons
                            currentSection={
                                currentSection
                            }
                            totalSections={
                                sections.length
                            }
                            onPrevious={
                                HandlePrevious
                            }
                            onNext={
                                HandleNext
                            }
                            onSaveDraft={
                                HandleSaveDraft
                            }
                            loading={
                                saving ||
                                submitting
                            }
                        />


                        {isLastSection && (

                            <Typography
                                className="questionnaire-submit-hint"
                            >
                                Review your answers before selecting
                                Submit Questionnaire.
                            </Typography>

                        )}


                        {(saving || submitting) && (

                            <div className="questionnaire-operation-status">

                                <CircularProgress size={18} />

                                <Typography
                                    color="text.secondary"
                                >
                                    {submitting
                                        ? "Submitting application..."
                                        : "Saving draft..."}
                                </Typography>

                            </div>

                        )}

                    </footer>

                </Paper>


                {/* SAVE DRAFT DIALOG */}

                <SaveDraftDialog
                    open={draftSaved}
                    onClose={() =>
                        setDraftSaved(false)
                    }
                    onContinue={() =>
                        setDraftSaved(false)
                    }
                />


                {/* =================================================
                    APPLICATION SUBMITTED
                ================================================= */}

                {applicationSubmitted && (

                    <Paper
                        elevation={0}
                        sx={{
                            mt: 3,
                            p: 3,
                            borderRadius: 3,
                            border:
                                "1px solid #d7e3f0"
                        }}
                    >

                        <Stack
                            spacing={2}
                            alignItems="center"
                        >

                            <Typography
                                variant="h6"
                                fontWeight={800}
                            >
                                Application Submitted
                            </Typography>


                            <Typography
                                textAlign="center"
                                color="text.secondary"
                            >
                                Your application has been submitted.
                                The next step is to pay the application fee.
                            </Typography>


                            <Button
                                variant="contained"
                                size="large"
                                onClick={() =>
                                    navigate(
                                        `/client/payment/${questionnaireId}`
                                    )
                                }
                            >
                                Continue to Payment
                            </Button>

                        </Stack>

                    </Paper>

                )}

            </Container>

        </Box>
    );
}