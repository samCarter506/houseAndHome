
import React, { useCallback, useEffect, useState } from "react";

import {
    Box,
    Paper,
    Typography,
    Button,
    Chip,
    CircularProgress,
    Alert,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Stack,
    Grid,
    Card,
    CardContent,
    Tooltip,
    IconButton,
    Divider
} from "@mui/material";

import {
    CloudUpload,
    Visibility,
    CheckCircle,
    Schedule,
    Refresh,
    Download,
    LocationOn,
    Person,
    Home,
    Payments,
    Close
} from "@mui/icons-material";

import {
    GetHousePlans,
    UploadHousePlanDesign,
    GetHousePlanById
} from "../../Services/QuestionaireAPI";


const formatCurrency = (value) => {
    const amount = Number(value);

    if (!Number.isFinite(amount)) {
        return "N/A";
    }

    return `R ${amount.toLocaleString("en-ZA")}`;
};


const formatDate = (value) => {
    if (!value) return "N/A";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "N/A";
    }

    return date.toLocaleDateString("en-ZA", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};


const getQuestionnaireAnswers = (plan) => {
    return plan?.QuestionnaireId?.Answers || {};
};


const getApplicantName = (plan) => {
    const answers = getQuestionnaireAnswers(plan);

    return (
        plan?.ApplicantName ||
        answers["PersonalInformation.FullName"] ||
        [
            plan?.UserId?.FirstName,
            plan?.UserId?.LastName
        ].filter(Boolean).join(" ") ||
        "N/A"
    );
};


const getDesignUrl = (plan) => {
    return (
        plan?.DesignUrl ||
        plan?.DesignFile?.FileUrl ||
        null
    );
};


const getDesignFileName = (plan) => {
    return (
        plan?.DesignFile?.OriginalName ||
        plan?.DesignFile?.FileName ||
        "House plan design"
    );
};


export default function HousePlans() {

    const [housePlans, setHousePlans] = useState([]);

    const [loading, setLoading] = useState(true);

    const [refreshing, setRefreshing] = useState(false);

    const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

    const [selectedHousePlan, setSelectedHousePlan] = useState(null);

    const [selectedFile, setSelectedFile] = useState(null);

    const [uploading, setUploading] = useState(false);

    const [viewDialogOpen, setViewDialogOpen] = useState(false);

    const [viewingPlan, setViewingPlan] = useState(null);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    // =====================================================
    // LOAD HOUSE PLANS
    // =====================================================

    const LoadHousePlans = useCallback(async (showRefresh = false) => {

        try {

            if (showRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await GetHousePlans();

            console.log("HOUSE PLANS RESPONSE:", response);

            if (!response?.success) {
                throw new Error(
                    response?.message || "Unable to retrieve house plans."
                );
            }

            // Additional frontend protection:
            // only display approved and successfully paid records.
            const eligiblePlans = (response.data || []).filter(plan => {

                const questionnaire = plan.QuestionnaireId || {};

                const questionnaireStatus =
                    plan.QuestionnaireStatus || questionnaire.Status;

                const paymentStatus =
                    plan.PaymentStatus || questionnaire.PaymentStatus;

                return (
                    questionnaireStatus === "Approved" &&
                    paymentStatus === "SUCCEEDED"
                );
            });

            setHousePlans(eligiblePlans);

        } catch (err) {

            console.error("Load house plans error:", err);

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load house plans."
            );

        } finally {

            setLoading(false);
            setRefreshing(false);

        }

    }, []);


    useEffect(() => {
        LoadHousePlans();
    }, [LoadHousePlans]);


    // =====================================================
    // STATUS
    // =====================================================

    const GetStatus = (status) => {

        if (status === "Completed") {
            return {
                label: "Completed",
                color: "success",
                icon: <CheckCircle fontSize="small" />
            };
        }

        return {
            label: "Processing",
            color: "warning",
            icon: <Schedule fontSize="small" />
        };
    };


    // =====================================================
    // OPEN UPLOAD DIALOG
    // =====================================================

    const OpenUploadDialog = (housePlan) => {

        setSelectedHousePlan(housePlan);
        setSelectedFile(null);
        setError("");
        setUploadDialogOpen(true);

    };


    // =====================================================
    // CLOSE UPLOAD DIALOG
    // =====================================================

    const CloseUploadDialog = () => {

        if (uploading) return;

        setUploadDialogOpen(false);
        setSelectedHousePlan(null);
        setSelectedFile(null);

    };


    // =====================================================
    // SELECT FILE
    // =====================================================

    const HandleFileChange = (event) => {

        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {

            setError(
                "Only PDF, JPG, PNG and WEBP files are allowed."
            );

            setSelectedFile(null);
            event.target.value = "";

            return;
        }

        const maxSize = 25 * 1024 * 1024;

        if (file.size > maxSize) {

            setError("The maximum file size is 25MB.");

            setSelectedFile(null);
            event.target.value = "";

            return;
        }

        setError("");
        setSelectedFile(file);

    };


    // =====================================================
    // UPLOAD DESIGN
    // =====================================================

    const HandleUpload = async () => {

        if (!selectedHousePlan?._id) {

            setError("Please select a valid house plan.");

            return;
        }

        if (!selectedFile) {

            setError("Please select a design file.");

            return;
        }

        try {

            setUploading(true);

            setError("");
            setSuccess("");

            const response = await UploadHousePlanDesign(
                selectedHousePlan._id,
                selectedFile
            );

            if (!response?.success) {

                throw new Error(
                    response?.message || "House plan upload failed."
                );

            }

            // Close directly because CloseUploadDialog blocks
            // closing while uploading is true.
            setUploadDialogOpen(false);
            setSelectedHousePlan(null);
            setSelectedFile(null);

            setSuccess("House plan design uploaded successfully.");

            await LoadHousePlans(true);

        } catch (err) {

            console.error("Upload house plan error:", err);

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to upload house plan."
            );

        } finally {

            setUploading(false);

        }

    };


    // =====================================================
    // VIEW HOUSE PLAN
    // =====================================================

    const HandleView = async (housePlanId) => {

        try {

            setError("");

            const response = await GetHousePlanById(housePlanId);

            if (!response?.success) {

                throw new Error(
                    response?.message || "Unable to load house plan."
                );

            }

            setViewingPlan(response.data);
            setViewDialogOpen(true);

        } catch (err) {

            console.error("View house plan error:", err);

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load house plan."
            );

        }

    };


    // =====================================================
    // RENDER DESIGN
    // =====================================================

    const RenderDesign = (plan) => {

        const url = getDesignUrl(plan);

        if (!url) {
            return (
                <Chip
                    label="Not Uploaded"
                    size="small"
                    variant="outlined"
                />
            );
        }

        return (
            <Stack direction="row" spacing={1} alignItems="center">

                <Chip
                    label="Uploaded"
                    color="success"
                    size="small"
                />

                <Tooltip title="View design">

                    <IconButton
                        size="small"
                        color="primary"
                        onClick={() => HandleView(plan._id)}
                    >
                        <Visibility fontSize="small" />
                    </IconButton>

                </Tooltip>

            </Stack>
        );

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <Box sx={{ width: "100%" }}>

            {/* HEADER */}

            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                mb={3}
            >

                <Box>

                    <Typography variant="h4" fontWeight={700}>
                        House Plans
                    </Typography>

                    <Typography color="text.secondary" mt={0.5}>
                        Manage approved and successfully paid house-plan applications.
                    </Typography>

                </Box>

                <Button
                    variant="outlined"
                    startIcon={
                        refreshing
                            ? <CircularProgress size={17} />
                            : <Refresh />
                    }
                    onClick={() => LoadHousePlans(true)}
                    disabled={loading || refreshing}
                >
                    Refresh
                </Button>

            </Stack>


            {/* SUMMARY CARDS */}

            <Grid container spacing={2} mb={3}>

                <Grid item xs={12} sm={4}>

                    <Card variant="outlined">

                        <CardContent>

                            <Stack direction="row" spacing={2} alignItems="center">

                                <Home color="primary" />

                                <Box>

                                    <Typography variant="body1" color="text.secondary">
                                        Total House Plans
                                    </Typography>

                                    <Typography variant="h5" fontWeight={700}>
                                        {housePlans.length}
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>


                <Grid item xs={12} sm={4}>

                    <Card variant="outlined">

                        <CardContent>

                            <Stack direction="row" spacing={2} alignItems="center">

                                <Schedule color="warning" />

                                <Box>

                                    <Typography variant="body1" color="text.secondary">
                                        Processing
                                    </Typography>

                                    <Typography variant="h5" fontWeight={700}>
                                        {
                                            housePlans.filter(
                                                plan => plan.Status === "Processing"
                                            ).length
                                        }
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>


                <Grid item xs={12} sm={4}>

                    <Card variant="outlined">

                        <CardContent>

                            <Stack direction="row" spacing={2} alignItems="center">

                                <CheckCircle color="success" />

                                <Box>

                                    <Typography variant="body2" color="text.secondary">
                                        Completed
                                    </Typography>

                                    <Typography variant="h5" fontWeight={700}>
                                        {
                                            housePlans.filter(
                                                plan => plan.Status === "Completed"
                                            ).length
                                        }
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>


            {/* ALERTS */}

            {error && (

                <Alert
                    severity="error"
                    sx={{ mb: 2 }}
                    onClose={() => setError("")}
                >
                    {error}
                </Alert>

            )}

            {success && (

                <Alert
                    severity="success"
                    sx={{ mb: 2 }}
                    onClose={() => setSuccess("")}
                >
                    {success}
                </Alert>

            )}


            {/* HOUSE PLANS TABLE */}

            <TableContainer
                component={Paper}
                elevation={2}
                sx={{ borderRadius: 2 }}
            >

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>Applicant</TableCell>

                            <TableCell>House Type</TableCell>

                            <TableCell>Architectural Style</TableCell>

                            <TableCell>Bedrooms</TableCell>

                            <TableCell>Budget</TableCell>

                            <TableCell>Location</TableCell>

                            <TableCell>Payment</TableCell>

                            <TableCell>Status</TableCell>

                            <TableCell>Design</TableCell>

                            <TableCell align="right">Action</TableCell>

                        </TableRow>

                    </TableHead>


                    <TableBody>

                        {loading && (

                            <TableRow>

                                <TableCell colSpan={10} align="center">

                                    <Box py={5}>

                                        <CircularProgress />

                                        <Typography mt={2} color="text.secondary">
                                            Loading house plans...
                                        </Typography>

                                    </Box>

                                </TableCell>

                            </TableRow>

                        )}


                        {!loading && housePlans.length === 0 && (

                            <TableRow>

                                <TableCell colSpan={10} align="center">

                                    <Box py={5}>

                                        <Home
                                            sx={{
                                                fontSize: 45,
                                                color: "text.disabled"
                                            }}
                                        />

                                        <Typography fontWeight={600} mt={1}>
                                            No house plans found
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                            mt={1}
                                        >
                                            Approved applications with successful payments will appear here.
                                        </Typography>

                                    </Box>

                                </TableCell>

                            </TableRow>

                        )}


                        {!loading && housePlans.map(plan => {

                            const status = GetStatus(plan.Status);

                            return (

                                <TableRow
                                    key={plan._id}
                                    hover
                                >

                                    {/* APPLICANT */}

                                    <TableCell>

                                        <Stack spacing={0.5}>

                                            <Typography fontWeight={600}>
                                                {getApplicantName(plan)}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {plan.ApplicantEmail || "N/A"}
                                            </Typography>

                                        </Stack>

                                    </TableCell>


                                    {/* HOUSE TYPE */}

                                    <TableCell>
                                        {plan.HouseType || "N/A"}
                                    </TableCell>


                                    {/* STYLE */}

                                    <TableCell>
                                        {plan.ArchitecturalStyle || "N/A"}
                                    </TableCell>


                                    {/* BEDROOMS */}

                                    <TableCell>
                                        {plan.Bedrooms ?? "N/A"}
                                    </TableCell>


                                    {/* BUDGET */}

                                    <TableCell>
                                        {formatCurrency(plan.Budget)}
                                    </TableCell>


                                    {/* LOCATION */}

                                    <TableCell>

                                        <Stack direction="row" spacing={0.5} alignItems="center">

                                            <LocationOn
                                                fontSize="small"
                                                color="action"
                                            />

                                            <Typography variant="body2">
                                                {
                                                    [
                                                        plan.PropertyCity,
                                                        plan.PropertyProvince
                                                    ].filter(Boolean).join(", ") || "N/A"
                                                }
                                            </Typography>

                                        </Stack>

                                    </TableCell>


                                    {/* PAYMENT */}

                                    <TableCell>

                                        <Chip
                                            label={plan.PaymentStatus || "Unknown"}
                                            color={
                                                plan.PaymentStatus === "SUCCEEDED"
                                                    ? "success"
                                                    : "error"
                                            }
                                            size="small"
                                        />

                                    </TableCell>


                                    {/* HOUSE PLAN STATUS */}

                                    <TableCell>

                                        <Chip
                                            icon={status.icon}
                                            label={status.label}
                                            color={status.color}
                                            size="small"
                                        />

                                    </TableCell>


                                    {/* DESIGN */}

                                    <TableCell>
                                        {RenderDesign(plan)}
                                    </TableCell>


                                    {/* ACTION */}

                                    <TableCell align="right">

                                        {plan.Status === "Processing" && (

                                            <Button
                                                variant="contained"
                                                size="small"
                                                startIcon={<CloudUpload />}
                                                onClick={() => OpenUploadDialog(plan)}
                                            >
                                                Upload
                                            </Button>

                                        )}

                                        {plan.Status === "Completed" && (

                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<Visibility />}
                                                onClick={() => HandleView(plan._id)}
                                            >
                                                View
                                            </Button>

                                        )}

                                    </TableCell>

                                </TableRow>

                            );

                        })}

                    </TableBody>

                </Table>

            </TableContainer>


            {/* =====================================================
                UPLOAD DIALOG
            ===================================================== */}

            <Dialog
                open={uploadDialogOpen}
                onClose={CloseUploadDialog}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>
                    Upload Completed House Plan
                </DialogTitle>

                <DialogContent>

                    <Box py={2}>

                        <Typography color="text.secondary" mb={2}>
                            Upload the final house-plan design received from the architect or designer.
                        </Typography>

                        {selectedHousePlan && (

                            <Paper
                                variant="outlined"
                                sx={{ p: 2, mb: 3 }}
                            >

                                <Typography variant="body2" color="text.secondary">
                                    Applicant
                                </Typography>

                                <Typography fontWeight={600}>
                                    {getApplicantName(selectedHousePlan)}
                                </Typography>

                                <Divider sx={{ my: 1.5 }} />

                                <Typography variant="body2" color="text.secondary">
                                    House Type
                                </Typography>

                                <Typography fontWeight={600}>
                                    {selectedHousePlan.HouseType || "N/A"}
                                </Typography>

                            </Paper>

                        )}


                        <Button
                            component="label"
                            variant="outlined"
                            fullWidth
                            startIcon={<CloudUpload />}
                            sx={{ py: 1.5 }}
                            disabled={uploading}
                        >

                            {selectedFile
                                ? selectedFile.name
                                : "Select Design File"
                            }

                            <input
                                hidden
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                onChange={HandleFileChange}
                            />

                        </Button>


                        <Typography
                            variant="caption"
                            color="text.secondary"
                            display="block"
                            mt={1}
                        >
                            Accepted formats: PDF, JPG, PNG and WEBP.
                            Maximum size: 25MB.
                        </Typography>

                    </Box>

                </DialogContent>


                <DialogActions>

                    <Button
                        onClick={CloseUploadDialog}
                        disabled={uploading}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={
                            uploading
                                ? <CircularProgress size={18} color="inherit" />
                                : <CloudUpload />
                        }
                        disabled={!selectedFile || uploading}
                        onClick={HandleUpload}
                    >
                        {uploading ? "Uploading..." : "Upload Design"}
                    </Button>

                </DialogActions>

            </Dialog>


            {/* =====================================================
                VIEW DESIGN DIALOG
            ===================================================== */}

            <Dialog
                open={viewDialogOpen}
                onClose={() => setViewDialogOpen(false)}
                fullWidth
                maxWidth="lg"
            >

                <DialogTitle>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        House Plan Design

                        <IconButton onClick={() => setViewDialogOpen(false)}>
                            <Close />
                        </IconButton>

                    </Stack>

                </DialogTitle>


                <DialogContent dividers>

                    {viewingPlan && (() => {

                        const url = getDesignUrl(viewingPlan);

                        const fileName = getDesignFileName(viewingPlan);

                        const mimeType =
                            viewingPlan?.DesignFile?.MimeType || "";

                        const isImage =
                            mimeType.startsWith("image/") ||
                            /\.(jpg|jpeg|png|webp)$/i.test(url || "");

                        return (

                            <Box py={2}>

                                <Typography fontWeight={600} mb={1}>
                                    {getApplicantName(viewingPlan)}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    mb={2}
                                >
                                    {fileName}
                                </Typography>


                                {url ? (

                                    <>

                                        {isImage ? (

                                            <Box
                                                component="img"
                                                src={url}
                                                alt="House plan design"
                                                sx={{
                                                    width: "100%",
                                                    maxHeight: 650,
                                                    objectFit: "contain",
                                                    borderRadius: 2
                                                }}
                                            />

                                        ) : (

                                            <Box
                                                sx={{
                                                    width: "100%",
                                                    minHeight: 600
                                                }}
                                            >

                                                <iframe
                                                    src={url}
                                                    title="House Plan Design"
                                                    width="100%"
                                                    height="600"
                                                    style={{ border: "none" }}
                                                />

                                            </Box>

                                        )}


                                        <Button
                                            component="a"
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            download
                                            variant="outlined"
                                            startIcon={<Download />}
                                            sx={{ mt: 2 }}
                                        >
                                            Open / Download Design
                                        </Button>

                                    </>

                                ) : (

                                    <Alert severity="info">
                                        No design file has been uploaded.
                                    </Alert>

                                )}

                            </Box>

                        );

                    })()}

                </DialogContent>


                <DialogActions>

                    <Button onClick={() => setViewDialogOpen(false)}>
                        Close
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

}
