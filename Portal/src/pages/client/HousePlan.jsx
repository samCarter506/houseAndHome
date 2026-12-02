
import React, { useEffect, useState, useCallback } from "react";

import {
    Box,
    Container,
    Paper,
    Stack,
    Typography,
    Alert,
    CircularProgress,
    Chip,
    Button,
    Divider,
    Grid
} from "@mui/material";

import "./HousePlan.css";

import {
    CheckCircle,
    RadioButtonUnchecked,
    HourglassEmpty,
    Architecture,
    Description,
    Download,
    Refresh,
    Payment,
    Home,
    LocationOn,
    CalendarMonth
} from "@mui/icons-material";

import * as QuestionnaireApi from "../../Services/QuestionaireAPI";
import { DownloadHousePlan } from "../../Services/HousePlanApi";


export default function ClientHousePlan() {

    // =========================================================
    // STATE
    // =========================================================

    const [application, setApplication] = useState(null);
    const [housePlan, setHousePlan] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [downloading, setDownloading] = useState(false);


    // =========================================================
    // LOAD APPLICATION AND HOUSE PLAN
    // =========================================================

    const LoadApplication = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            setApplication(null);
            setHousePlan(null);

            // -------------------------------------------------
            // 1. GET THE LOGGED-IN USER'S QUESTIONNAIRE
            // -------------------------------------------------

            const response =
                await QuestionnaireApi.GetCurrentQuestionnaire();

            console.log(
                "CURRENT QUESTIONNAIRE RESPONSE:",
                response
            );

            let questionnaire =
                response?.questionnaire ||
                response?.data?.questionnaire ||
                response?.data ||
                response;

            // Handle an API that returns an array.
            if (Array.isArray(questionnaire)) {
                questionnaire = questionnaire[0] || null;
            }

            // No questionnaire exists.
            if (
                !questionnaire ||
                response?.hasApplication === false
            ) {

                setApplication(null);
                setHousePlan(null);

                return;
            }

            // -------------------------------------------------
            // 2. SUPPORT A COMBINED HOUSEPLAN RESPONSE
            // -------------------------------------------------
            // If the endpoint returns a combined record:
            //
            // {
            //   QuestionnaireId: {...},
            //   HousePlanId: null,
            //   PaymentStatus: "SUCCEEDED"
            // }
            //
            // Separate the questionnaire and house plan data.

            if (questionnaire.QuestionnaireId) {

                const combinedRecord = questionnaire;

                const questionnaireData =
                    combinedRecord.QuestionnaireId;

                setApplication({
                    ...questionnaireData,
                    PaymentStatus:
                        combinedRecord.PaymentStatus ||
                        questionnaireData.PaymentStatus
                });

                if (combinedRecord.HousePlanId) {

                    setHousePlan({
                        _id: combinedRecord.HousePlanId,
                        Status: combinedRecord.Status,
                        DesignUrl: combinedRecord.DesignUrl,
                        DesignFile: combinedRecord.DesignFile,
                        ArchitectNotes:
                            combinedRecord.ArchitectNotes,
                        UploadedAt:
                            combinedRecord.UploadedAt
                    });

                } else {

                    setHousePlan(null);

                }

                return;
            }

            // -------------------------------------------------
            // 3. NORMALISE QUESTIONNAIRE RESPONSE
            // -------------------------------------------------

            if (!questionnaire._id) {

                throw new Error(
                    "The questionnaire response does not contain an ID."
                );

            }

            setApplication(questionnaire);

            // -------------------------------------------------
            // 4. GET HOUSE PLAN LINKED TO THIS QUESTIONNAIRE
            // -------------------------------------------------

            try {

                const housePlanResponse =
                    await QuestionnaireApi.GetHousePlan(
                        questionnaire._id
                    );

                console.log(
                    "HOUSE PLAN RESPONSE:",
                    housePlanResponse
                );

                const plan =
                    housePlanResponse?.housePlan ||
                    housePlanResponse?.data?.housePlan ||
                    housePlanResponse?.data ||
                    housePlanResponse;

                setHousePlan(
                    plan && plan._id ? plan : null
                );

            } catch (housePlanError) {

                // A 404 means the questionnaire exists,
                // but the HousePlan record has not been created.

                if (
                    housePlanError?.response?.status === 404
                ) {

                    console.log(
                        "No HousePlan record exists yet."
                    );

                    setHousePlan(null);

                } else {

                    throw housePlanError;

                }

            }

        } catch (err) {

            console.error(
                "LOAD HOUSE PLAN ERROR:",
                err
            );

            if (err?.response?.status === 404) {

                setApplication(null);
                setHousePlan(null);

            } else {

                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load your application."
                );

            }

        } finally {

            setLoading(false);

        }

    }, []);


    // =========================================================
    // LOAD WHEN PAGE OPENS
    // =========================================================

    useEffect(() => {

        LoadApplication();

    }, [LoadApplication]);


    const HandleDownloadHousePlan = async () => {
        if (!housePlan?._id) {
            setError("House plan information is missing.");
            return;
        }

        // Open a window synchronously so browser popup blockers do not
        // block the download after the authenticated API request.
        const downloadWindow = window.open("", "_blank");

        try {
            setDownloading(true);
            const result = await DownloadHousePlan(housePlan._id);

            if (!result?.downloadUrl) {
                throw new Error("The download link was not returned by the server.");
            }

            if (downloadWindow) {
                downloadWindow.location.href = result.downloadUrl;
            } else {
                window.location.assign(result.downloadUrl);
            }
        } catch (downloadError) {
            if (downloadWindow) downloadWindow.close();
            console.error("House plan download error:", downloadError);
            setError(
                downloadError?.response?.data?.message ||
                downloadError?.message ||
                "Unable to download your house plan."
            );
        } finally {
            setDownloading(false);
        }
    };


    // =========================================================
    // QUESTIONNAIRE STATUS
    // =========================================================

    const status = String(
        application?.Status ||
        application?.status ||
        application?.ApplicationStatus ||
        application?.applicationStatus ||
        ""
    ).trim().toLowerCase();


    // =========================================================
    // PAYMENT STATUS
    // =========================================================

    const paymentStatus = String(
        application?.PaymentStatus ||
        application?.paymentStatus ||
        ""
    ).trim().toUpperCase();


    const paymentCompletedDate =
        application?.PaymentCompletedAt ||
        application?.paymentCompletedAt ||
        application?.PaidAt ||
        application?.paidAt;


    // =========================================================
    // HOUSE PLAN STATUS
    // =========================================================

    const housePlanStatus = String(
        housePlan?.Status ||
        housePlan?.status ||
        ""
    ).trim().toLowerCase();


    // =========================================================
    // QUESTIONNAIRE STATUS HELPERS
    // =========================================================

    function IsApplicationStatusCompleted(statusName) {

        const statusOrder = {

            "not started": 0,
            "draft": 0,
            "submitted": 1,
            "under review": 2,
            "approved": 3,
            "rejected": -1

        };

        const current = statusOrder[status] ?? 0;
        const target = statusOrder[statusName] ?? 0;

        return (
            current >= target &&
            current !== -1
        );

    }


    // =========================================================
    // HOUSE PLAN STATUS HELPERS
    // =========================================================

    function IsHousePlanProcessing() {

        return housePlanStatus === "processing";

    }


    function IsHousePlanCompleted() {

        return housePlanStatus === "completed";

    }


    // =========================================================
    // PAYMENT HELPERS
    // =========================================================

    function GetPaymentLabel() {

        switch (paymentStatus) {

            case "SUCCEEDED":
                return "Payment Successful";

            case "PROCESSING":
                return "Payment Processing";

            case "FAILED":
                return "Payment Failed";

            case "PENDING":
                return "Payment Pending";

            case "CANCELLED":
                return "Payment Cancelled";

            default:
                return paymentStatus || "Not Available";

        }

    }


    function GetPaymentColor() {

        switch (paymentStatus) {

            case "SUCCEEDED":
                return "success";

            case "PROCESSING":
                return "warning";

            case "FAILED":
            case "CANCELLED":
                return "error";

            case "PENDING":
                return "info";

            default:
                return "default";

        }

    }


    // =========================================================
    // APPLICATION STATUS HELPERS
    // =========================================================

    function GetStatusLabel() {

        if (!application) {
            return "Not Started";
        }

        if (!status) {
            return "Submitted";
        }

        return status
            .split(" ")
            .map(word =>
                word.charAt(0).toUpperCase() +
                word.slice(1)
            )
            .join(" ");

    }


    function GetStatusColor() {

        switch (status) {

            case "approved":
                return "success";

            case "rejected":
                return "error";

            case "under review":
                return "warning";

            case "submitted":
                return "info";

            default:
                return "default";

        }

    }


    // =========================================================
    // FORMAT DATE
    // =========================================================

    function FormatDate(date) {

        if (!date) {
            return "—";
        }

        const parsed = new Date(date);

        if (Number.isNaN(parsed.getTime())) {
            return "—";
        }

        return parsed.toLocaleDateString(
            "en-ZA",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

    }


    // =========================================================
    // FORMAT CURRENCY
    // =========================================================

    function FormatCurrency(value) {

        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            return "Not provided";
        }

        const amount = Number(value);

        if (Number.isNaN(amount)) {
            return value;
        }

        return new Intl.NumberFormat(
            "en-ZA",
            {
                style: "currency",
                currency: "ZAR",
                maximumFractionDigits: 2
            }
        ).format(amount);

    }


    // =========================================================
    // READ QUESTIONNAIRE ANSWERS
    // =========================================================

    const answers = application?.Answers || {};


    function GetAnswer(key, fallback = "Not provided") {

        const value = answers[key];

        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            return fallback;
        }

        if (typeof value === "boolean") {
            return value ? "Yes" : "No";
        }

        return value;

    }


    // =========================================================
    // APPLICATION INFORMATION
    // =========================================================

    const applicationNumber =
        application?.ApplicationNumber ||
        application?.applicationNumber ||
        application?.ReferenceNumber ||
        application?.referenceNumber ||
        application?._id;


    const submittedDate =
        application?.SubmittedAt ||
        application?.submittedAt ||
        application?.SubmittedDate ||
        application?.submittedDate;


    const housePlanCreatedDate =
        housePlan?.createdAt ||
        housePlan?.CreatedAt;


    const housePlanUploadedDate =
        housePlan?.UploadedAt ||
        housePlan?.uploadedAt;


    // Support both the new DesignFile structure and
    // the older DesignUrl property.

    const designUrl =
        housePlan?.DesignFile?.FileUrl ||
        housePlan?.DesignUrl ||
        housePlan?.designUrl ||
        null;


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (

            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                }}
            >

                <Stack spacing={2} alignItems="center">

                    <CircularProgress />

                    <Typography color="text.secondary">
                        Loading your house plan...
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

            <Container maxWidth="md" sx={{ py: 6 }}>

                <Paper sx={{ p: 4, borderRadius: 3 }}>

                    <Stack spacing={3} alignItems="center">

                        <Alert severity="error" sx={{ width: "100%" }}>
                            {error}
                        </Alert>

                        <Button
                            variant="contained"
                            startIcon={<Refresh />}
                            onClick={LoadApplication}
                        >
                            Try Again
                        </Button>

                    </Stack>

                </Paper>

            </Container>

        );

    }


    // =========================================================
    // NO APPLICATION
    // =========================================================

    if (!application) {

        return (

            <Container maxWidth="md" sx={{ py: 6 }}>

                <Paper
                    sx={{
                        p: 5,
                        borderRadius: 3,
                        textAlign: "center"
                    }}
                >

                    <Architecture
                        sx={{
                            fontSize: 70,
                            color: "#1976d2",
                            mb: 2
                        }}
                    />

                    <Typography
                        variant="h4"
                        fontWeight={700}
                        gutterBottom
                    >
                        My House Plan
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        You do not have an application yet.
                        Complete your application to begin
                        the house plan process.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => {
                            window.location.href =
                                "/client/questionnaire";
                        }}
                    >
                        Start Application
                    </Button>

                </Paper>

            </Container>

        );

    }


    // =========================================================
    // MAIN PAGE
    // =========================================================

    return (

        <Container
            maxWidth="lg"
            sx={{
                py: {
                    xs: 3,
                    md: 5
                }
            }}
        >

            <Stack spacing={3}>

                {/* =============================================
                    HEADER
                ============================================= */}

                <Box>

                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row"
                        }}
                        justifyContent="space-between"
                        alignItems={{
                            xs: "flex-start",
                            sm: "center"
                        }}
                        spacing={2}
                    >

                        <Box>

                            <Typography
                                variant="h4"
                                fontWeight={800}
                                gutterBottom
                            >
                                My House Plan
                            </Typography>

                            <Typography color="text.secondary">
                                Track your application, payment and
                                house plan progress.
                            </Typography>

                        </Box>

                        <Button
                            variant="outlined"
                            startIcon={<Refresh />}
                            onClick={LoadApplication}
                        >
                            Refresh
                        </Button>

                    </Stack>

                </Box>


                {/* =============================================
                    APPLICATION SUMMARY
                ============================================= */}

                <Paper
                    elevation={2}
                    sx={{
                        p: {
                            xs: 2,
                            md: 3
                        },
                        borderRadius: 3
                    }}
                >

                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row"
                        }}
                        spacing={2}
                        alignItems={{
                            xs: "flex-start",
                            sm: "center"
                        }}
                        justifyContent="space-between"
                    >

                        <Box>

                            <Typography
                                variant="overline"
                                color="text.secondary"
                            >
                                Application Reference
                            </Typography>

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                {applicationNumber}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Submitted on {FormatDate(submittedDate)}
                            </Typography>

                        </Box>

                        <Chip
                            label={GetStatusLabel()}
                            color={GetStatusColor()}
                            sx={{ fontWeight: 700 }}
                        />

                    </Stack>

                </Paper>


                {/* =============================================
                    PAYMENT INFORMATION
                ============================================= */}

                <Paper
                    elevation={2}
                    sx={{
                        p: {
                            xs: 2,
                            md: 3
                        },
                        borderRadius: 3
                    }}
                >

                    <Stack spacing={2}>

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <Payment color="action" />

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                Payment Information
                            </Typography>

                        </Stack>

                        <Divider />

                        <Grid container spacing={2}>

                            <Grid item xs={12} sm={6}>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Payment Status
                                </Typography>

                                <Box sx={{ mt: 1 }}>

                                    <Chip
                                        label={GetPaymentLabel()}
                                        color={GetPaymentColor()}
                                        sx={{ fontWeight: 700 }}
                                    />

                                </Box>

                            </Grid>

                            <Grid item xs={12} sm={6}>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Payment Completed
                                </Typography>

                                <Typography fontWeight={600}>
                                    {FormatDate(paymentCompletedDate)}
                                </Typography>

                            </Grid>

                            <Grid item xs={12} sm={6}>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Payment Reference
                                </Typography>

                                <Typography fontWeight={600}>
                                    {application?.PaymentId || "—"}
                                </Typography>

                            </Grid>

                        </Grid>

                        {paymentStatus === "PROCESSING" && (

                            <Alert severity="info">
                                Your payment is still being processed.
                                Your payment status will update when
                                confirmation is received.
                            </Alert>

                        )}

                        {paymentStatus === "SUCCEEDED" && (

                            <Alert severity="success">
                                Your payment has been confirmed successfully.
                            </Alert>

                        )}

                        {paymentStatus === "FAILED" && (

                            <Alert severity="error">
                                Your payment was unsuccessful.
                                Please contact support for assistance.
                            </Alert>

                        )}

                    </Stack>

                </Paper>


                {/* =============================================
                    HOUSE REQUIREMENTS
                ============================================= */}

                <Paper
                    elevation={2}
                    sx={{
                        p: {
                            xs: 2,
                            md: 3
                        },
                        borderRadius: 3
                    }}
                >

                    <Stack spacing={2}>

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <Home color="action" />

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                Your House Requirements
                            </Typography>

                        </Stack>

                        <Divider />

                        <Grid container spacing={3}>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="House Type"
                                    value={GetAnswer(
                                        "HouseInformation.HouseType"
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Architectural Style"
                                    value={GetAnswer(
                                        "HouseInformation.ArchitecturalStyle"
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Number of Floors"
                                    value={GetAnswer(
                                        "HouseInformation.Floors"
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Bedrooms"
                                    value={GetAnswer("Rooms.Bedrooms")}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Bathrooms"
                                    value={GetAnswer("Rooms.Bathrooms")}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Guest Toilet"
                                    value={GetAnswer("Rooms.GuestToilet")}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Living Rooms"
                                    value={GetAnswer("Rooms.LivingRooms")}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Dining Rooms"
                                    value={GetAnswer("Rooms.DiningRooms")}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <InfoItem
                                    label="Budget"
                                    value={FormatCurrency(
                                        GetAnswer(
                                            "HouseInformation.Budget",
                                            null
                                        )
                                    )}
                                />
                            </Grid>

                        </Grid>

                        <Divider />

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <LocationOn color="action" />

                            <Typography fontWeight={700}>
                                Property Location
                            </Typography>

                        </Stack>

                        <Grid container spacing={3}>

                            <Grid item xs={12} sm={4}>
                                <InfoItem
                                    label="Province"
                                    value={GetAnswer(
                                        "PropertyInformation.Province"
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <InfoItem
                                    label="City"
                                    value={GetAnswer(
                                        "PropertyInformation.City"
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <InfoItem
                                    label="Suburb"
                                    value={GetAnswer(
                                        "PropertyInformation.Suburb"
                                    )}
                                />
                            </Grid>

                        </Grid>

                    </Stack>

                </Paper>


                {/* =============================================
                    APPLICATION PROGRESS
                ============================================= */}

                <Paper
                    elevation={2}
                    sx={{
                        p: {
                            xs: 2,
                            md: 4
                        },
                        borderRadius: 3
                    }}
                >

                    <Typography
                        variant="h5"
                        fontWeight={700}
                        gutterBottom
                    >
                        Application Progress
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 4 }}
                    >
                        Follow the progress of your application
                        and house plan.
                    </Typography>


                    <StatusStep
                        title="Application Submitted"
                        description="Your application has been successfully submitted."
                        completed={IsApplicationStatusCompleted("submitted")}
                        current={status === "submitted"}
                    />


                    <StatusStep
                        title="Application Under Review"
                        description="Our team is reviewing the information you provided."
                        completed={IsApplicationStatusCompleted("under review")}
                        current={status === "under review"}
                    />


                    <StatusStep
                        title="Application Approved"
                        description="Your application has been approved."
                        completed={IsApplicationStatusCompleted("approved")}
                        current={
                            status === "approved" &&
                            !housePlan
                        }
                    />


                    <StatusStep
                        title="House Plan In Progress"
                        description={
                            IsHousePlanProcessing()
                                ? "Our architect is currently working on your house plan."
                                : "Your house plan will be prepared after your application is approved."
                        }
                        completed={IsHousePlanCompleted()}
                        current={IsHousePlanProcessing()}
                    />


                    <StatusStep
                        title="House Plan Ready"
                        description={
                            IsHousePlanCompleted()
                                ? "Your house plan is ready to view or download."
                                : "Your completed house plan will appear here once the design has been uploaded."
                        }
                        completed={IsHousePlanCompleted()}
                        current={IsHousePlanCompleted()}
                        last
                    />

                </Paper>


                {/* =============================================
                    WAITING FOR APPROVAL
                ============================================= */}

                {status === "under review" && (

                    <Alert severity="info">

                        <Typography fontWeight={700}>
                            Your Application Is Under Review
                        </Typography>

                        Your questionnaire has been submitted.
                        Our team will review your application and
                        update its status.

                    </Alert>

                )}


                {/* =============================================
                    PAYMENT CONFIRMED, WAITING FOR APPROVAL
                ============================================= */}

                {paymentStatus === "SUCCEEDED" &&
                    status !== "approved" &&
                    status !== "rejected" && (

                    <Alert severity="success">

                        <Typography fontWeight={700}>
                            Payment Confirmed
                        </Typography>

                        Your payment has been received. Your
                        application is still going through the
                        review process.

                    </Alert>

                )}


                {/* =============================================
                    HOUSE PLAN NOT CREATED YET
                ============================================= */}

                {paymentStatus === "SUCCEEDED" &&
                    status === "approved" &&
                    !housePlan && (

                    <Paper
                        elevation={2}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            borderLeft: "5px solid #1976d2"
                        }}
                    >

                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row"
                            }}
                            spacing={2}
                            alignItems="center"
                        >

                            <HourglassEmpty
                                sx={{
                                    fontSize: 45,
                                    color: "#1976d2"
                                }}
                            />

                            <Box>

                                <Typography
                                    variant="h6"
                                    fontWeight={700}
                                >
                                    Preparing Your House Plan
                                </Typography>

                                <Typography color="text.secondary">
                                    Your application has been approved.
                                    Your HousePlan record or architect
                                    assignment has not appeared yet.
                                    Please check again later.
                                </Typography>

                            </Box>

                        </Stack>

                    </Paper>

                )}


                {/* =============================================
                    HOUSE PLAN PROCESSING
                ============================================= */}

                {IsHousePlanProcessing() && (

                    <Paper
                        elevation={2}
                        sx={{
                            p: {
                                xs: 3,
                                md: 4
                            },
                            borderRadius: 3,
                            borderLeft: "5px solid #1976d2"
                        }}
                    >

                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row"
                            }}
                            spacing={2}
                            alignItems={{
                                xs: "flex-start",
                                sm: "center"
                            }}
                        >

                            <HourglassEmpty
                                sx={{
                                    fontSize: 50,
                                    color: "#1976d2"
                                }}
                            />

                            <Box>

                                <Typography
                                    variant="h6"
                                    fontWeight={700}
                                >
                                    Your House Plan Is Being Prepared
                                </Typography>

                                <Typography color="text.secondary">
                                    Your application has been approved.
                                    The architect is currently working
                                    on your house plan.
                                </Typography>

                                {housePlanCreatedDate && (

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mt: 1 }}
                                    >
                                        House plan started on{" "}
                                        {FormatDate(housePlanCreatedDate)}
                                    </Typography>

                                )}

                                {housePlan?.ArchitectNotes && (

                                    <Alert
                                        severity="info"
                                        sx={{ mt: 2 }}
                                    >
                                        <strong>Architect Notes:</strong>{" "}
                                        {housePlan.ArchitectNotes}
                                    </Alert>

                                )}

                            </Box>

                        </Stack>

                    </Paper>

                )}


                {/* =============================================
                    REJECTED APPLICATION
                ============================================= */}

                {status === "rejected" && (

                    <Alert
                        severity="error"
                        icon={<Description />}
                    >

                        <Typography fontWeight={700}>
                            Application Not Approved
                        </Typography>

                        Your application was not approved.
                        Please contact our team for more information.

                    </Alert>

                )}


                {/* =============================================
                    HOUSE PLAN COMPLETED
                ============================================= */}

                {IsHousePlanCompleted() && (

                    <Paper
                        elevation={2}
                        sx={{
                            p: {
                                xs: 3,
                                md: 4
                            },
                            borderRadius: 3,
                            textAlign: "center"
                        }}
                    >

                        <Architecture
                            sx={{
                                fontSize: 60,
                                color: "#1976d2",
                                mb: 2
                            }}
                        />

                        <Typography
                            variant="h5"
                            fontWeight={700}
                            gutterBottom
                        >
                            Your House Plan Is Ready
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 3 }}
                        >
                            Your house plan has been completed.
                            You can now view or download the design.
                        </Typography>

                        {designUrl ? (

                            <Button
                                variant="contained"
                                startIcon={downloading ? <CircularProgress size={18} color="inherit" /> : <Download />}
                                onClick={HandleDownloadHousePlan}
                                disabled={downloading || !housePlan?._id}
                            >
                                {downloading ? "Preparing Download..." : "Download House Plan"}
                            </Button>

                        ) : (

                            <Alert severity="warning">
                                The house plan is marked as completed,
                                but its design file URL is missing.
                                Please contact the administrator.
                            </Alert>

                        )}

                        {housePlanUploadedDate && (

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 2 }}
                            >
                                Completed on{" "}
                                {FormatDate(housePlanUploadedDate)}
                            </Typography>

                        )}

                    </Paper>

                )}


                {/* =============================================
                    FOOTER INFORMATION
                ============================================= */}

                {submittedDate && (

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        textAlign="center"
                    >
                        <CalendarMonth
                            sx={{
                                fontSize: 14,
                                verticalAlign: "middle",
                                mr: 0.5
                            }}
                        />

                        Application submitted on{" "}
                        {FormatDate(submittedDate)}

                    </Typography>

                )}

            </Stack>

        </Container>

    );

}


// =============================================================
// INFORMATION ITEM
// =============================================================

function InfoItem({ label, value }) {

    return (

        <Box>

            <Typography
                variant="body2"
                color="text.secondary"
                gutterBottom
            >
                {label}
            </Typography>

            <Typography
                variant="body1"
                fontWeight={600}
            >
                {value ?? "Not provided"}
            </Typography>

        </Box>

    );

}


// =============================================================
// STATUS STEP COMPONENT
// =============================================================

function StatusStep({
    title,
    description,
    completed,
    current,
    last = false
}) {

    return (

        <Box
            sx={{
                display: "flex",
                position: "relative"
            }}
        >

            <Box
                sx={{
                    width: 50,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flexShrink: 0
                }}
            >

                {completed ? (

                    <CheckCircle
                        sx={{
                            color: "#4CAF50",
                            fontSize: 32
                        }}
                    />

                ) : current ? (

                    <HourglassEmpty
                        sx={{
                            color: "#1976d2",
                            fontSize: 32
                        }}
                    />

                ) : (

                    <RadioButtonUnchecked
                        sx={{
                            color: "#B0BEC5",
                            fontSize: 32
                        }}
                    />

                )}

                {!last && (

                    <Box
                        sx={{
                            width: 2,
                            minHeight: 65,
                            backgroundColor: completed
                                ? "#4CAF50"
                                : "#E0E0E0",
                            my: 0.5
                        }}
                    />

                )}

            </Box>


            <Box
                sx={{
                    pb: last ? 0 : 3,
                    pl: 2
                }}
            >

                <Typography
                    variant="h6"
                    fontWeight={
                        current || completed
                            ? 700
                            : 500
                    }
                    color={
                        completed
                            ? "text.primary"
                            : current
                                ? "#1976d2"
                                : "text.secondary"
                    }
                >
                    {title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mt: 0.5,
                        maxWidth: 650
                    }}
                >
                    {description}
                </Typography>

            </Box>

        </Box>

    );

}
