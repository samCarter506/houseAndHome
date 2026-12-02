import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Grid,
    IconButton,
    InputAdornment,
    Paper,
    Snackbar,
    Stack,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";

import {
    AddHome,
    CheckCircle,
    Delete,
    Home,
    Refresh,
    Search,
    Visibility
} from "@mui/icons-material";

import * as QuestionnaireApi
    from "../../../Services/QuestionaireAPI";


export default function AdminHousePlans() {

    // =====================================================
    // STATE
    // =====================================================

    const [plans, setPlans] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [search, setSearch] =
        useState("");

    const [selectedPlan, setSelectedPlan] =
        useState(null);

    const [openDetails, setOpenDetails] =
        useState(false);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");

    const [processingId, setProcessingId] =
        useState(null);


    // =====================================================
    // LOAD PLANS
    // =====================================================

    const LoadPlans = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await QuestionnaireApi.GetHousePlans();

            setPlans(
                response?.data || []
            );

        } catch (err) {

            console.error(
                "Load House Plans:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to load house plans."
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // INITIAL LOAD
    // =====================================================

    useEffect(() => {

        LoadPlans();

    }, []);


    // =====================================================
    // FILTER
    // =====================================================

    const filteredPlans =
        useMemo(() => {

            if (!search.trim()) {

                return plans;

            }

            const value =
                search.toLowerCase();

            return plans.filter(
                (plan) => {

                    const user =
                        plan.UserId || {};

                    const questionnaire =
                        plan.QuestionnaireId || {};

                    const fullName =
                        user.FirstName
                            ? `${user.FirstName} ${user.LastName || ""}`
                            : questionnaire
                                ?.PersonalInformation
                                ?.FullName || "";

                    const email =
                        user.Email ||
                        questionnaire
                            ?.PersonalInformation
                            ?.Email ||
                        "";

                    return (

                        fullName
                            .toLowerCase()
                            .includes(value)

                        ||

                        email
                            .toLowerCase()
                            .includes(value)

                        ||

                        String(
                            plan._id
                        )
                            .toLowerCase()
                            .includes(value)

                        ||

                        String(
                            plan.Status
                        )
                            .toLowerCase()
                            .includes(value)

                    );

                }
            );

        }, [plans, search]);


    // =====================================================
    // STATUS COLOR
    // =====================================================

    const GetStatusColor =
        (status) => {

            switch (status) {

                case "Not Generated":
                    return "default";

                case "Generating":
                    return "warning";

                case "Generated":
                    return "info";

                case "Reviewed":
                    return "primary";

                case "Finalized":
                    return "success";

                default:
                    return "default";

            }

        };


    // =====================================================
    // CLIENT NAME
    // =====================================================

    const GetClientName =
        (plan) => {

            const user =
                plan?.UserId;

            const questionnaire =
                plan?.QuestionnaireId;

            if (
                user?.FirstName ||
                user?.LastName
            ) {

                return `${user.FirstName || ""} ${user.LastName || ""}`
                    .trim();

            }

            return (
                questionnaire
                    ?.PersonalInformation
                    ?.FullName ||
                "Unknown Client"
            );

        };


    // =====================================================
    // CLIENT EMAIL
    // =====================================================

    const GetClientEmail =
        (plan) => {

            return (
                plan?.UserId?.Email ||
                plan?.QuestionnaireId
                    ?.PersonalInformation
                    ?.Email ||
                "No email"
            );

        };


    // =====================================================
    // OPEN DETAILS
    // =====================================================

    const HandleView =
        (plan) => {

            setSelectedPlan(plan);

            setOpenDetails(true);

        };


    // =====================================================
    // GENERATE
    // =====================================================

    const HandleGenerate =
        async (plan) => {

            const questionnaireId =
                plan?.QuestionnaireId?._id ||
                plan?.QuestionnaireId;

            if (!questionnaireId) {

                setError(
                    "Questionnaire ID could not be found."
                );

                return;

            }

            try {

                setProcessingId(
                    plan._id
                );

                setError("");

                const response =
                    await QuestionnaireApi
                        .GenerateHousePlan(
                            questionnaireId
                        );

                setSuccess(
                    response?.message ||
                    "House plan generated successfully."
                );

                await LoadPlans();

            } catch (err) {

                console.error(
                    "Generate House Plan:",
                    err
                );

                setError(
                    err?.response?.data?.message ||
                    "Failed to generate house plan."
                );

            } finally {

                setProcessingId(null);

            }

        };


    // =====================================================
    // REVIEW
    // =====================================================

    const HandleReview =
        async (plan) => {

            try {

                setProcessingId(
                    plan._id
                );

                setError("");

                const response =
                    await QuestionnaireApi
                        .ReviewHousePlan(
                            plan._id
                        );

                setSuccess(
                    response?.message ||
                    "House plan reviewed successfully."
                );

                await LoadPlans();

                setSelectedPlan(
                    response?.data || null
                );

            } catch (err) {

                console.error(
                    "Review House Plan:",
                    err
                );

                setError(
                    err?.response?.data?.message ||
                    "Failed to review house plan."
                );

            } finally {

                setProcessingId(null);

            }

        };


    // =====================================================
    // FINALIZE
    // =====================================================

    const HandleFinalize =
        async (plan) => {

            const confirmed =
                window.confirm(
                    "Are you sure you want to finalize this house plan?"
                );

            if (!confirmed) {

                return;

            }

            try {

                setProcessingId(
                    plan._id
                );

                setError("");

                const response =
                    await QuestionnaireApi
                        .FinalizeHousePlan(
                            plan._id
                        );

                setSuccess(
                    response?.message ||
                    "House plan finalized successfully."
                );

                await LoadPlans();

                setSelectedPlan(
                    response?.data || null
                );

            } catch (err) {

                console.error(
                    "Finalize House Plan:",
                    err
                );

                setError(
                    err?.response?.data?.message ||
                    "Failed to finalize house plan."
                );

            } finally {

                setProcessingId(null);

            }

        };


    // =====================================================
    // DELETE
    // =====================================================

    const HandleDelete =
        async (plan) => {

            const confirmed =
                window.confirm(
                    "Delete this house plan?"
                );

            if (!confirmed) {

                return;

            }

            try {

                setProcessingId(
                    plan._id
                );

                setError("");

                await QuestionnaireApi
                    .DeleteHousePlan(
                        plan._id
                    );

                setSuccess(
                    "House plan deleted successfully."
                );

                await LoadPlans();

            } catch (err) {

                console.error(
                    "Delete House Plan:",
                    err
                );

                setError(
                    err?.response?.data?.message ||
                    "Failed to delete house plan."
                );

            } finally {

                setProcessingId(null);

            }

        };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <Box
            sx={{
                width: "100%",
                pb: 4
            }}
        >

            {/* =============================================
                HEADER
            ============================================= */}

            <Stack
                direction={{
                    xs: "column",
                    md: "row"
                }}
                justifyContent="space-between"
                alignItems={{
                    xs: "flex-start",
                    md: "center"
                }}
                spacing={2}
                sx={{
                    mb: 3
                }}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        House Plans
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            mt: 0.5
                        }}
                    >
                        Manage AI-generated house plans
                        for approved applications.
                    </Typography>

                </Box>

                <Button
                    variant="outlined"
                    startIcon={
                        <Refresh />
                    }
                    onClick={
                        LoadPlans
                    }
                    disabled={
                        loading
                    }
                >
                    Refresh
                </Button>

            </Stack>


            {/* =============================================
                SUMMARY
            ============================================= */}

            <Grid
                container
                spacing={2}
                sx={{
                    mb: 3
                }}
            >

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3
                    }}
                >

                    <SummaryCard
                        title="Total Plans"
                        value={plans.length}
                        icon={
                            <Home />
                        }
                    />

                </Grid>


                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3
                    }}
                >

                    <SummaryCard
                        title="Not Generated"
                        value={
                            plans.filter(
                                p =>
                                    p.Status ===
                                    "Not Generated"
                            ).length
                        }
                        icon={
                            <AddHome />
                        }
                    />

                </Grid>


                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3
                    }}
                >

                    <SummaryCard
                        title="Generated"
                        value={
                            plans.filter(
                                p =>
                                    p.Status ===
                                    "Generated"
                            ).length
                        }
                        icon={
                            <Visibility />
                        }
                    />

                </Grid>


                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3
                    }}
                >

                    <SummaryCard
                        title="Finalized"
                        value={
                            plans.filter(
                                p =>
                                    p.Status ===
                                    "Finalized"
                            ).length
                        }
                        icon={
                            <CheckCircle />
                        }
                    />

                </Grid>

            </Grid>


            {/* =============================================
                SEARCH
            ============================================= */}

            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mb: 3,
                    border:
                        "1px solid",
                    borderColor:
                        "divider",
                    borderRadius: 3
                }}
            >

                <TextField
                    fullWidth
                    placeholder="Search client, email, plan ID or status..."
                    value={
                        search
                    }
                    onChange={
                        e =>
                            setSearch(
                                e.target.value
                            )
                    }
                    InputProps={{
                        startAdornment: (
                            <InputAdornment
                                position="start"
                            >
                                <Search />
                            </InputAdornment>
                        )
                    }}
                />

            </Paper>


            {/* =============================================
                CONTENT
            ============================================= */}

            {loading ? (

                <Box
                    sx={{
                        display: "flex",
                        justifyContent:
                            "center",
                        py: 10
                    }}
                >

                    <CircularProgress />

                </Box>

            ) : filteredPlans.length === 0 ? (

                <Paper
                    elevation={0}
                    sx={{
                        py: 10,
                        textAlign: "center",
                        border:
                            "1px solid",
                        borderColor:
                            "divider",
                        borderRadius: 3
                    }}
                >

                    <Home
                        sx={{
                            fontSize: 60,
                            color:
                                "text.secondary",
                            mb: 2
                        }}
                    />

                    <Typography
                        variant="h6"
                        fontWeight={600}
                    >
                        No house plans found
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Approved applications will
                        appear here.
                    </Typography>

                </Paper>

            ) : (

                <Grid
                    container
                    spacing={3}
                >

                    {filteredPlans.map(
                        (plan) => (

                            <Grid
                                key={
                                    plan._id
                                }
                                size={{
                                    xs: 12,
                                    md: 6,
                                    lg: 4
                                }}
                            >

                                <HousePlanCard
                                    plan={
                                        plan
                                    }
                                    clientName={
                                        GetClientName(
                                            plan
                                        )
                                    }
                                    clientEmail={
                                        GetClientEmail(
                                            plan
                                        )
                                    }
                                    statusColor={
                                        GetStatusColor(
                                            plan.Status
                                        )
                                    }
                                    processing={
                                        processingId ===
                                        plan._id
                                    }
                                    onView={
                                        HandleView
                                    }
                                    onGenerate={
                                        HandleGenerate
                                    }
                                    onReview={
                                        HandleReview
                                    }
                                    onFinalize={
                                        HandleFinalize
                                    }
                                    onDelete={
                                        HandleDelete
                                    }
                                />

                            </Grid>

                        )
                    )}

                </Grid>

            )}


            {/* =============================================
                DETAILS DIALOG
            ============================================= */}

            <HousePlanDetailsDialog
                open={
                    openDetails
                }
                plan={
                    selectedPlan
                }
                onClose={() =>
                    setOpenDetails(false)
                }
            />


            {/* =============================================
                ERROR
            ============================================= */}

            <Snackbar
                open={
                    Boolean(error)
                }
                autoHideDuration={
                    5000
                }
                onClose={() =>
                    setError("")
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="error"
                    variant="filled"
                    onClose={() =>
                        setError("")
                    }
                >
                    {error}
                </Alert>

            </Snackbar>


            {/* =============================================
                SUCCESS
            ============================================= */}

            <Snackbar
                open={
                    Boolean(success)
                }
                autoHideDuration={
                    4000
                }
                onClose={() =>
                    setSuccess("")
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() =>
                        setSuccess("")
                    }
                >
                    {success}
                </Alert>

            </Snackbar>

        </Box>

    );

}


// ========================================================
// SUMMARY CARD
// ========================================================

function SummaryCard({
    title,
    value,
    icon
}) {

    return (

        <Card
            elevation={0}
            sx={{
                border:
                    "1px solid",
                borderColor:
                    "divider",
                borderRadius: 3
            }}
        >

            <CardContent>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Box>

                        <Typography
                            color="text.secondary"
                            variant="body2"
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={700}
                            sx={{
                                mt: 0.5
                            }}
                        >
                            {value}
                        </Typography>

                    </Box>

                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 2,
                            bgcolor:
                                "primary.50",
                            color:
                                "primary.main"
                        }}
                    >
                        {icon}
                    </Box>

                </Stack>

            </CardContent>

        </Card>

    );

}


// ========================================================
// HOUSE PLAN CARD
// ========================================================

function HousePlanCard({
    plan,
    clientName,
    clientEmail,
    statusColor,
    processing,
    onView,
    onGenerate,
    onReview,
    onFinalize,
    onDelete
}) {

    return (

        <Card
            elevation={0}
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border:
                    "1px solid",
                borderColor:
                    "divider",
                borderRadius: 3,
                transition:
                    "0.2s",
                "&:hover": {
                    boxShadow:
                        4
                }
            }}
        >

            <CardContent
                sx={{
                    flex: 1
                }}
            >

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    spacing={2}
                >

                    <Box>

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            {clientName}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {clientEmail}
                        </Typography>

                    </Box>

                    <Chip
                        label={
                            plan.Status
                        }
                        color={
                            statusColor
                        }
                        size="small"
                    />

                </Stack>


                <Divider
                    sx={{
                        my: 2
                    }}
                />


                <Grid
                    container
                    spacing={2}
                >

                    <InfoItem
                        label="Bedrooms"
                        value={
                            plan.Bedrooms ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Bathrooms"
                        value={
                            plan.Bathrooms ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Garage"
                        value={
                            plan.Garage ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Floors"
                        value={
                            plan.Floors ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Size"
                        value={
                            plan.EstimatedSize
                                ? `${plan.EstimatedSize} m²`
                                : "-"
                        }
                    />

                    <InfoItem
                        label="Estimated Cost"
                        value={
                            plan.EstimatedCost
                                ? `R ${Number(
                                    plan.EstimatedCost
                                ).toLocaleString()}`
                                : "-"
                        }
                    />

                </Grid>


                {plan.HouseStyle && (

                    <Box
                        sx={{
                            mt: 2
                        }}
                    >

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            HOUSE STYLE
                        </Typography>

                        <Typography
                            fontWeight={600}
                        >
                            {plan.HouseStyle}
                        </Typography>

                    </Box>

                )}

            </CardContent>


            <Divider />


            <Stack
                direction="row"
                spacing={1}
                sx={{
                    p: 2
                }}
                flexWrap="wrap"
            >

                <Button
                    size="small"
                    variant="outlined"
                    startIcon={
                        <Visibility />
                    }
                    onClick={() =>
                        onView(plan)
                    }
                >
                    View
                </Button>


                {plan.Status ===
                    "Not Generated" && (

                    <Button
                        size="small"
                        variant="contained"
                        startIcon={
                            processing
                                ? (
                                    <CircularProgress
                                        size={16}
                                        color="inherit"
                                    />
                                )
                                : (
                                    <AddHome />
                                )
                        }
                        disabled={
                            processing
                        }
                        onClick={() =>
                            onGenerate(plan)
                        }
                    >
                        Generate
                    </Button>

                )}


                {plan.Status ===
                    "Generated" && (

                    <Button
                        size="small"
                        variant="contained"
                        onClick={() =>
                            onReview(plan)
                        }
                        disabled={
                            processing
                        }
                        startIcon={
                            processing
                                ? (
                                    <CircularProgress
                                        size={16}
                                        color="inherit"
                                    />
                                )
                                : (
                                    <Visibility />
                                )
                        }
                    >
                        Review
                    </Button>

                )}


                {plan.Status ===
                    "Reviewed" && (

                    <Button
                        size="small"
                        variant="contained"
                        color="success"
                        onClick={() =>
                            onFinalize(plan)
                        }
                        disabled={
                            processing
                        }
                        startIcon={
                            processing
                                ? (
                                    <CircularProgress
                                        size={16}
                                        color="inherit"
                                    />
                                )
                                : (
                                    <CheckCircle />
                                )
                        }
                    >
                        Finalize
                    </Button>

                )}


                <Tooltip
                    title="Delete house plan"
                >

                    <IconButton
                        color="error"
                        onClick={() =>
                            onDelete(plan)
                        }
                        disabled={
                            processing
                        }
                    >
                        <Delete />
                    </IconButton>

                </Tooltip>

            </Stack>

        </Card>

    );

}


// ========================================================
// INFO ITEM
// ========================================================

function InfoItem({
    label,
    value
}) {

    return (

        <Grid
            size={{
                xs: 6,
                sm: 4
            }}
        >

            <Typography
                variant="caption"
                color="text.secondary"
            >
                {label}
            </Typography>

            <Typography
                fontWeight={600}
            >
                {value}
            </Typography>

        </Grid>

    );

}


// ========================================================
// DETAILS DIALOG
// ========================================================

function HousePlanDetailsDialog({
    open,
    plan,
    onClose
}) {

    if (!plan) {

        return null;

    }

    const questionnaire =
        plan.QuestionnaireId;

    const features =
        plan.Features || [];

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Box>

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            House Plan Details
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {questionnaire
                                ?.PersonalInformation
                                ?.FullName ||
                                "Client"}
                        </Typography>

                    </Box>

                    <Chip
                        label={
                            plan.Status
                        }
                        color={
                            plan.Status ===
                            "Finalized"
                                ? "success"
                                : "info"
                        }
                    />

                </Stack>

            </DialogTitle>


            <DialogContent dividers>

                <Grid
                    container
                    spacing={3}
                >

                    <InfoItem
                        label="House Style"
                        value={
                            plan.HouseStyle ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Bedrooms"
                        value={
                            plan.Bedrooms ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Bathrooms"
                        value={
                            plan.Bathrooms ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Garage"
                        value={
                            plan.Garage ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Floors"
                        value={
                            plan.Floors ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Estimated Size"
                        value={
                            plan.EstimatedSize
                                ? `${plan.EstimatedSize} m²`
                                : "-"
                        }
                    />

                    <InfoItem
                        label="Estimated Cost"
                        value={
                            plan.EstimatedCost
                                ? `R ${Number(
                                    plan.EstimatedCost
                                ).toLocaleString()}`
                                : "-"
                        }
                    />

                </Grid>


                <Divider
                    sx={{
                        my: 3
                    }}
                />


                <Typography
                    variant="h6"
                    fontWeight={700}
                    sx={{
                        mb: 1
                    }}
                >
                    AI Recommendation
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{
                        whiteSpace:
                            "pre-wrap"
                    }}
                >
                    {plan.Recommendation ||
                        "No recommendation available."}
                </Typography>


                {features.length > 0 && (

                    <Box
                        sx={{
                            mt: 3
                        }}
                    >

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{
                                mb: 1
                            }}
                        >
                            Features
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            flexWrap="wrap"
                            useFlexGap
                        >

                            {features.map(
                                (
                                    feature,
                                    index
                                ) => (

                                    <Chip
                                        key={
                                            index
                                        }
                                        label={
                                            feature
                                        }
                                    />

                                )
                            )}

                        </Stack>

                    </Box>

                )}


                {plan.AIConceptPrompt && (

                    <Box
                        sx={{
                            mt: 3
                        }}
                    >

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{
                                mb: 1
                            }}
                        >
                            AI Concept Prompt
                        </Typography>

                        <Paper
                            variant="outlined"
                            sx={{
                                p: 2,
                                bgcolor:
                                    "background.default"
                            }}
                        >

                            <Typography
                                variant="body2"
                                sx={{
                                    whiteSpace:
                                        "pre-wrap"
                                }}
                            >
                                {
                                    plan.AIConceptPrompt
                                }
                            </Typography>

                        </Paper>

                    </Box>

                )}

            </DialogContent>


            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Close
                </Button>

            </DialogActions>

        </Dialog>

    );

}