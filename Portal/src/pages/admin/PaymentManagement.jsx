
import React, { useCallback, useEffect, useState } from "react";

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
    MenuItem,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";

import {
    Refresh,
    Search,
    Visibility,
    Payments,
    CheckCircle,
    PendingActions,

    CurrencyExchange,
 
    CalendarMonth,
    ReceiptLong
} from "@mui/icons-material";

// CHANGE THIS IMPORT PATH TO YOUR ACTUAL API SERVICE FILE
import { GetAllPayments } from "../../Services/paymentApi";


const STATUS_OPTIONS = [
    "ALL",
    "PENDING",
    "PROCESSING",
    "SUCCEEDED",
    "FAILED",
    "CANCELLED",
    "REFUNDED"
];


// =====================================================
// FORMAT CURRENCY
// =====================================================

const formatCurrency = (amount, currency = "ZAR") => {

    return new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: currency || "ZAR"
    }).format(Number(amount || 0));

};


// =====================================================
// FORMAT DATE
// =====================================================

const formatDate = (date) => {

    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "N/A";
    }

    return parsedDate.toLocaleString("en-ZA", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });

};


// =====================================================
// STATUS CHIP
// =====================================================

const PaymentStatusChip = ({ status }) => {

    const config = {

        SUCCEEDED: {
            color: "success",
            label: "Successful"
        },

        PROCESSING: {
            color: "info",
            label: "Processing"
        },

        PENDING: {
            color: "warning",
            label: "Pending"
        },

        FAILED: {
            color: "error",
            label: "Failed"
        },

        CANCELLED: {
            color: "default",
            label: "Cancelled"
        },

        REFUNDED: {
            color: "secondary",
            label: "Refunded"
        }

    };

    const selected = config[status] || {
        color: "default",
        label: status || "Unknown"
    };

    return (
        <Chip
            label={selected.label}
            color={selected.color}
            size="small"
            variant="outlined"
            sx={{
                fontWeight: 700,
                borderRadius: "7px"
            }}
        />
    );

};


// =====================================================
// SUMMARY CARD
// =====================================================

const SummaryCard = ({
    title,
    value,
    subtitle,
    icon,
    color
}) => {

    return (
        <Card
            elevation={0}
            sx={{
                height: "100%",
                border: "1px solid #e5eaf0",
                borderRadius: 3,
                transition: "0.2s",
                "&:hover": {
                    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                    transform: "translateY(-2px)"
                }
            }}
        >

            <CardContent sx={{ p: 2.5 }}>

                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                >

                    <Box>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            fontWeight={600}
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={800}
                            sx={{ mt: 1, color: "#102a43" }}
                        >
                            {value}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {subtitle}
                        </Typography>

                    </Box>

                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2.5,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: `${color}15`,
                            color
                        }}
                    >
                        {icon}
                    </Box>

                </Stack>

            </CardContent>

        </Card>
    );

};


// =====================================================
// MAIN COMPONENT
// =====================================================

const PaymentsManagement = () => {

    // -------------------------------------------------
    // STATES
    // -------------------------------------------------

    const [payments, setPayments] = useState([]);

    const [statistics, setStatistics] = useState({
        total: 0,
        pending: 0,
        processing: 0,
        succeeded: 0,
        failed: 0,
        cancelled: 0,
        refunded: 0
    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(10);

    const [totalPayments, setTotalPayments] = useState(0);

    const [status, setStatus] = useState("ALL");

    const [searchInput, setSearchInput] = useState("");

    const [search, setSearch] = useState("");

    const [startDate, setStartDate] = useState("");

    const [endDate, setEndDate] = useState("");

    const [selectedPayment, setSelectedPayment] = useState(null);

    const [detailsOpen, setDetailsOpen] = useState(false);


    // -------------------------------------------------
    // FETCH PAYMENTS
    // -------------------------------------------------

    const fetchPayments = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            const response = await GetAllPayments({

                page: page + 1,

                limit: rowsPerPage,

                status,

                search,

                startDate,

                endDate

            });

            if (!response?.success) {

                throw new Error(
                    response?.message || "Unable to retrieve payments."
                );

            }

            setPayments(response.data || []);

            setStatistics(
                response.statistics || {
                    total: 0,
                    pending: 0,
                    processing: 0,
                    succeeded: 0,
                    failed: 0,
                    cancelled: 0,
                    refunded: 0
                }
            );

            setTotalPayments(
                response.totalPayments || 0
            );

        } catch (err) {

            console.error(
                "FETCH PAYMENTS ERROR:",
                err
            );

            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to load payments."
            );

        } finally {

            setLoading(false);

        }

    }, [
        page,
        rowsPerPage,
        status,
        search,
        startDate,
        endDate
    ]);


    // -------------------------------------------------
    // LOAD PAYMENTS
    // -------------------------------------------------

    useEffect(() => {

        fetchPayments();

    }, [fetchPayments]);


    // -------------------------------------------------
    // SEARCH
    // -------------------------------------------------

    const handleSearch = () => {

        setPage(0);

        setSearch(searchInput.trim());

    };


    // -------------------------------------------------
    // RESET FILTERS
    // -------------------------------------------------

    const handleReset = () => {

        setSearchInput("");
        setSearch("");
        setStatus("ALL");
        setStartDate("");
        setEndDate("");
        setPage(0);

    };


    // -------------------------------------------------
    // OPEN DETAILS
    // -------------------------------------------------

    const handleViewPayment = (payment) => {

        setSelectedPayment(payment);

        setDetailsOpen(true);

    };


    // -------------------------------------------------
    // CLOSE DETAILS
    // -------------------------------------------------

    const handleCloseDetails = () => {

        setDetailsOpen(false);

        setSelectedPayment(null);

    };


    // -------------------------------------------------
    // PAGINATION
    // -------------------------------------------------

    const handleChangePage = (event, newPage) => {

        setPage(newPage);

    };


    const handleChangeRowsPerPage = (event) => {

        setRowsPerPage(
            parseInt(event.target.value, 10)
        );

        setPage(0);

    };


    // =================================================
    // RENDER
    // =================================================

    return (

        <Box
            sx={{
                p: { xs: 2, md: 3 },
                bgcolor: "#f6f9fc",
                minHeight: "100vh"
            }}
        >

            {/* =========================================
                PAGE HEADER
            ========================================= */}

            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                sx={{ mb: 3 }}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={800}
                        color="#102a43"
                    >
                        Payments Management
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Monitor and manage all HouseAndHome payment transactions.
                    </Typography>

                </Box>

                <Button
                    variant="contained"
                    startIcon={<Refresh />}
                    onClick={fetchPayments}
                    disabled={loading}
                    sx={{
                        bgcolor: "#1976d2",
                        borderRadius: 2,
                        px: 3,
                        py: 1.2,
                        textTransform: "none",
                        fontWeight: 700
                    }}
                >
                    Refresh Payments
                </Button>

            </Stack>


            {/* =========================================
                ERROR MESSAGE
            ========================================= */}

            {error && (

                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={fetchPayments}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>

            )}


            {/* =========================================
                SUMMARY CARDS
            ========================================= */}

            <Grid
                container
                spacing={2}
                sx={{ mb: 3 }}
            >

                <Grid item xs={12} sm={6} lg={3}>
                    <SummaryCard
                        title="Total Payments"
                        value={statistics.total}
                        subtitle="All recorded transactions"
                        icon={<Payments />}
                        color="#1976d2"
                    />
                </Grid>

                <Grid item xs={12} sm={6} lg={3}>
                    <SummaryCard
                        title="Successful"
                        value={statistics.succeeded}
                        subtitle="Payments completed"
                        icon={<CheckCircle />}
                        color="#2e7d32"
                    />
                </Grid>

                <Grid item xs={12} sm={6} lg={3}>
                    <SummaryCard
                        title="Processing"
                        value={statistics.processing}
                        subtitle="Awaiting confirmation"
                        icon={<PendingActions />}
                        color="#0288d1"
                    />
                </Grid>

                <Grid item xs={12} sm={6} lg={3}>
                    <SummaryCard
                        title="Failed"
                        value={statistics.failed}
                        subtitle="Unsuccessful transactions"
                        color="#d32f2f"
                    />
                </Grid>

            </Grid>


            {/* =========================================
                SECONDARY STATISTICS
            ========================================= */}

            <Paper
                elevation={0}
                sx={{
                    border: "1px solid #e5eaf0",
                    p: 2,
                    mb: 3
                }}
            >

                <Grid container spacing={2}>

                    {[
                        {
                            label: "Pending",
                            value: statistics.pending
                        },
                        {
                            label: "Cancelled",
                            value: statistics.cancelled
                        },
                        {
                            label: "Refunded",
                            value: statistics.refunded
                        }
                    ].map((item) => (

                        <Grid
                            item
                            xs={4}
                            key={item.label}
                        >

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {item.label}
                            </Typography>

                            <Typography
                                variant="h6"
                                fontWeight={800}
                                color="#102a43"
                            >
                                {item.value}
                            </Typography>

                        </Grid>

                    ))}

                </Grid>

            </Paper>


            {/* =========================================
                FILTERS
            ========================================= */}

            <Paper
                elevation={0}
                sx={{
                    p: 2.5,
                    border: "1px solid #e5eaf0",
                    mb: 3
                }}
            >

                <Typography
                    variant="h6"
                    fontWeight={800}
                    color="#102a43"
                    sx={{ mb: 2 }}
                >
                    Search and Filters
                </Typography>


                <Grid
                    container
                    spacing={2}
                    alignItems="center"
                >

                    <Grid item xs={12} md={4}>

                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search payment ID..."
                            value={searchInput}
                            onChange={(e) =>
                                setSearchInput(e.target.value)
                            }
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSearch();
                                }
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                )
                            }}
                        />

                    </Grid>


                    <Grid item xs={12} sm={6} md={2}>

                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Payment Status"
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                setPage(0);
                            }}
                        >

                            {STATUS_OPTIONS.map((option) => (

                                <MenuItem
                                    key={option}
                                    value={option}
                                >
                                    {option === "ALL" ? "All Statuses" : option}
                                </MenuItem>

                            ))}

                        </TextField>

                    </Grid>


                    <Grid item xs={12} sm={6} md={2}>

                        <TextField
                            fullWidth
                            size="small"
                            type="date"
                            label="Start Date"
                            value={startDate}
                            onChange={(e) => {
                                setStartDate(e.target.value);
                                setPage(0);
                            }}
                            InputLabelProps={{
                                shrink: true
                            }}
                        />

                    </Grid>


                    <Grid item xs={12} sm={6} md={2}>

                        <TextField
                            fullWidth
                            size="small"
                            type="date"
                            label="End Date"
                            value={endDate}
                            onChange={(e) => {
                                setEndDate(e.target.value);
                                setPage(0);
                            }}
                            InputLabelProps={{
                                shrink: true
                            }}
                        />

                    </Grid>


                    <Grid item xs={12} sm={6} md={2}>

                        <Stack
                            direction="row"
                            spacing={1}
                        >

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handleSearch}
                                sx={{
                                    textTransform: "none",
                                    borderRadius: 2
                                }}
                            >
                                Search
                            </Button>

                            <Tooltip title="Reset filters">

                                <IconButton
                                    onClick={handleReset}
                                    sx={{
                                        border: "1px solid #ddd",
                                        borderRadius: 2
                                    }}
                                >
                                    <Refresh />
                                </IconButton>

                            </Tooltip>

                        </Stack>

                    </Grid>

                </Grid>

            </Paper>


            {/* =========================================
                PAYMENTS TABLE
            ========================================= */}

            <Paper
                elevation={0}
                sx={{
                    border: "1px solid #e5eaf0",
            
                    overflow: "hidden"
                }}
            >

                <Box
                    sx={{
                        p: 2.5,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}
                >

                    <Box>

                        <Typography
                            variant="h6"
                            fontWeight={800}
                            color="#102a43"
                        >
                            Payment Transactions
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {totalPayments} transactions found
                        </Typography>

                    </Box>

                    <ReceiptLong
                        sx={{
                            color: "#1976d2",
                            fontSize: 30
                        }}
                    />

                </Box>


                <Divider />


                <TableContainer>

                    <Table
                        sx={{ minWidth: 950 }}
                        size="medium"
                    >

                        <TableHead
                            sx={{
                                bgcolor: "#f6f9fc"
                            }}
                        >

                            <TableRow>

                                <TableCell sx={{ fontWeight: 800 }}>
                                    PAYMENT ID
                                </TableCell>

                                <TableCell sx={{ fontWeight: 800 }}>
                                    FEE
                                </TableCell>

                                <TableCell sx={{ fontWeight: 800 }}>
                                    AMOUNT
                                </TableCell>

                                <TableCell sx={{ fontWeight: 800 }}>
                                    STATUS
                                </TableCell>

                                <TableCell sx={{ fontWeight: 800 }}>
                                    PAYMENT DATE
                                </TableCell>

                                <TableCell sx={{ fontWeight: 800 }}>
                                    QUESTIONNAIRE
                                </TableCell>

                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: 800 }}
                                >
                                    ACTIONS
                                </TableCell>

                            </TableRow>

                        </TableHead>


                        <TableBody>

                            {loading ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={7}
                                        align="center"
                                        sx={{ py: 8 }}
                                    >

                                        <CircularProgress />

                                        <Typography
                                            color="text.secondary"
                                            sx={{ mt: 2 }}
                                        >
                                            Loading payment transactions...
                                        </Typography>

                                    </TableCell>

                                </TableRow>

                            ) : payments.length === 0 ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={7}
                                        align="center"
                                        sx={{ py: 8 }}
                                    >

                                        <Payments
                                            sx={{
                                                fontSize: 48,
                                                color: "#b0bec5",
                                                mb: 1
                                            }}
                                        />

                                        <Typography
                                            fontWeight={700}
                                        >
                                            No payments found
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            Try changing your search or filters.
                                        </Typography>

                                    </TableCell>

                                </TableRow>

                            ) : (

                                payments.map((payment) => (

                                    <TableRow
                                        key={payment._id}
                                        hover
                                    >

                                        <TableCell>

                                            <Typography
                                                fontWeight={700}
                                                color="#1976d2"
                                                variant="body2"
                                            >
                                                {payment.PaymentID}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {payment.FeeCode || "No fee code"}
                                            </Typography>

                                        </TableCell>


                                        <TableCell>

                                            <Typography
                                                fontWeight={600}
                                                variant="body2"
                                            >
                                                {payment.FeeId?.Name ||
                                                    payment.Metadata?.FeeName ||
                                                    payment.FeeCode ||
                                                    "Application Fee"}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                Version {payment.FeeVersion ?? "N/A"}
                                            </Typography>

                                        </TableCell>


                                        <TableCell>

                                            <Typography
                                                fontWeight={800}
                                                color="#102a43"
                                            >
                                                {formatCurrency(
                                                    payment.Amount,
                                                    payment.Currency
                                                )}
                                            </Typography>

                                        </TableCell>


                                        <TableCell>

                                            <PaymentStatusChip
                                                status={payment.Status}
                                            />

                                        </TableCell>


                                        <TableCell>

                                            <Typography variant="body2">
                                                {formatDate(
                                                    payment.PaidAt ||
                                                    payment.createdAt
                                                )}
                                            </Typography>

                                        </TableCell>


                                        <TableCell>

                                            <Typography
                                                variant="body2"
                                                fontWeight={600}
                                            >
                                                {payment.QuestionnaireId?._id
                                                    ? String(
                                                        payment.QuestionnaireId._id
                                                    ).slice(-8)
                                                    : String(
                                                        payment.QuestionnaireId || ""
                                                    ).slice(-8) || "N/A"}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {payment.QuestionnaireId?.Status ||
                                                    "Application"}
                                            </Typography>

                                        </TableCell>


                                        <TableCell align="center">

                                            <Tooltip title="View payment details">

                                                <IconButton
                                                    color="primary"
                                                    onClick={() =>
                                                        handleViewPayment(payment)
                                                    }
                                                >
                                                    <Visibility />
                                                </IconButton>

                                            </Tooltip>

                                        </TableCell>

                                    </TableRow>

                                ))

                            )}

                        </TableBody>

                    </Table>

                </TableContainer>


                {/* PAGINATION */}

                <Divider />

                <TablePagination
                    component="div"
                    count={totalPayments}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25, 50, 100]}
                />

            </Paper>


            {/* =========================================
                PAYMENT DETAILS DIALOG
            ========================================= */}

            <Dialog
                open={detailsOpen}
                onClose={handleCloseDetails}
                fullWidth
                maxWidth="sm"
            >

                {selectedPayment && (

                    <>

                        <DialogTitle>

                            <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >

                                <Box>

                                    <Typography
                                        variant="h6"
                                        fontWeight={800}
                                    >
                                        Payment Details
                                    </Typography>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        {selectedPayment.PaymentID}
                                    </Typography>

                                </Box>

                                <IconButton onClick={handleCloseDetails}>
                                    <Close />
                                </IconButton>

                            </Stack>

                        </DialogTitle>


                        <Divider />


                        <DialogContent>

                            <Stack spacing={2.5}>

                                <Box
                                    sx={{
                                        bgcolor: "#f6f9fc",
                                        borderRadius: 2,
                                        p: 2
                                    }}
                                >

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Payment Amount
                                    </Typography>

                                    <Typography
                                        variant="h4"
                                        fontWeight={800}
                                        color="#102a43"
                                        sx={{ my: 1 }}
                                    >
                                        {formatCurrency(
                                            selectedPayment.Amount,
                                            selectedPayment.Currency
                                        )}
                                    </Typography>

                                    <PaymentStatusChip
                                        status={selectedPayment.Status}
                                    />

                                </Box>


                                <Typography fontWeight={800}>
                                    Transaction Information
                                </Typography>

                                {[
                                    [
                                        "Payment ID",
                                        selectedPayment.PaymentID
                                    ],
                                    [
                                        "Payment Record ID",
                                        selectedPayment._id
                                    ],
                                    [
                                        "Fee Code",
                                        selectedPayment.FeeCode
                                    ],
                                    [
                                        "Fee Version",
                                        selectedPayment.FeeVersion
                                    ],
                                    [
                                        "Fee Name",
                                        selectedPayment.FeeId?.Name ||
                                            selectedPayment.Metadata?.FeeName
                                    ],
                                    [
                                        "Currency",
                                        selectedPayment.Currency
                                    ],
                                    [
                                        "Payment Date",
                                        formatDate(selectedPayment.PaidAt)
                                    ],
                                    [
                                        "Created At",
                                        formatDate(selectedPayment.createdAt)
                                    ],
                                    [
                                        "Updated At",
                                        formatDate(selectedPayment.updatedAt)
                                    ]
                                ].map(([label, value]) => (

                                    <Stack
                                        key={label}
                                        direction="row"
                                        justifyContent="space-between"
                                        spacing={2}
                                    >

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {label}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            textAlign="right"
                                            sx={{
                                                overflowWrap: "anywhere",
                                                maxWidth: "60%"
                                            }}
                                        >
                                            {value || "N/A"}
                                        </Typography>

                                    </Stack>

                                ))}


                                <Divider />


                                <Typography fontWeight={800}>
                                    Stripe Information
                                </Typography>


                                {[
                                    [
                                        "Checkout Session",
                                        selectedPayment.StripeCheckoutSessionId
                                    ],
                                    [
                                        "Payment Intent",
                                        selectedPayment.StripePaymentIntentId
                                    ],
                                    [
                                        "Stripe Customer",
                                        selectedPayment.StripeCustomerId
                                    ]
                                ].map(([label, value]) => (

                                    <Stack
                                        key={label}
                                        direction="row"
                                        justifyContent="space-between"
                                        spacing={2}
                                    >

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {label}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            textAlign="right"
                                            sx={{
                                                overflowWrap: "anywhere",
                                                maxWidth: "60%"
                                            }}
                                        >
                                            {value || "N/A"}
                                        </Typography>

                                    </Stack>

                                ))}


                                <Divider />


                                <Typography fontWeight={800}>
                                    Questionnaire Information
                                </Typography>


                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    spacing={2}
                                >

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Questionnaire ID
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                        textAlign="right"
                                    >
                                        {selectedPayment.QuestionnaireId?._id ||
                                            selectedPayment.QuestionnaireId ||
                                            "N/A"}
                                    </Typography>

                                </Stack>


                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    spacing={2}
                                >

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Application Status
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                    >
                                        {selectedPayment.QuestionnaireId?.Status ||
                                            "N/A"}
                                    </Typography>

                                </Stack>


                                {selectedPayment.FailureReason && (

                                    <Alert severity="error">

                                        <strong>Failure Reason:</strong>{" "}
                                        {selectedPayment.FailureReason}

                                    </Alert>

                                )}

                            </Stack>

                        </DialogContent>


                        <DialogActions sx={{ p: 2.5 }}>

                            <Button
                                variant="contained"
                                onClick={handleCloseDetails}
                                sx={{
                                    textTransform: "none",
                                    px: 3
                                }}
                            >
                                Close
                            </Button>

                        </DialogActions>

                    </>

                )}

            </Dialog>

        </Box>

    );

};


export default PaymentsManagement;
