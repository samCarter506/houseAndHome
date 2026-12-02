import { useEffect, useMemo, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Stack,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";

import {
    GetPaymentFees,
    CreatePaymentFee,
    UpdatePaymentFee,
    UpdatePaymentFeeStatus,
    DeletePaymentFee
} from "../../Services/PaymentFeeAPI";

import "./PaymentFees.css";


// ======================================================
// DEFAULT FORM
// ======================================================

const defaultForm = {
    Code: "",
    Name: "",
    Description: "",
    Amount: "",
    Currency: "ZAR",
    Active: true
};


// ======================================================
// COMPONENT
// ======================================================

export default function PaymentFees() {

    // ==================================================
    // STATE
    // ==================================================

    const [fees, setFees] = useState([]);

    const [loading, setLoading] = useState(false);

    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    const [dialogOpen, setDialogOpen] =
        useState(false);

    const [editingFee, setEditingFee] =
        useState(null);

    const [form, setForm] =
        useState(defaultForm);

    const [formErrors, setFormErrors] =
        useState({});

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");


    // ==================================================
    // LOAD FEES
    // ==================================================

    const loadFees = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await GetPaymentFees();

            setFees(
                response?.data?.data ||
                response?.data ||
                []
            );

        } catch (err) {

            console.error(
                "loadFees:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to load payment fees."
            );

        } finally {

            setLoading(false);

        }

    };


    // ==================================================
    // INITIAL LOAD
    // ==================================================

    useEffect(() => {

        loadFees();

    }, []);


    // ==================================================
    // FILTERED FEES
    // ==================================================

    const filteredFees = useMemo(() => {

        const searchValue =
            search
                .trim()
                .toLowerCase();


        return fees.filter((fee) => {

            const matchesSearch =
                !searchValue ||
                fee.Code
                    ?.toLowerCase()
                    .includes(searchValue) ||
                fee.Name
                    ?.toLowerCase()
                    .includes(searchValue) ||
                fee.Description
                    ?.toLowerCase()
                    .includes(searchValue);


            const matchesStatus =
                statusFilter === "ALL" ||
                (
                    statusFilter === "ACTIVE" &&
                    fee.Active === true
                ) ||
                (
                    statusFilter === "INACTIVE" &&
                    fee.Active === false
                );


            return (
                matchesSearch &&
                matchesStatus
            );

        });

    }, [
        fees,
        search,
        statusFilter
    ]);


    // ==================================================
    // OPEN CREATE
    // ==================================================

    const handleAdd = () => {

        setEditingFee(null);

        setForm({
            ...defaultForm
        });

        setFormErrors({});

        setDialogOpen(true);

    };


    // ==================================================
    // OPEN EDIT
    // ==================================================

    const handleEdit = (fee) => {

        setEditingFee(fee);

        setForm({
            Code: fee.Code || "",
            Name: fee.Name || "",
            Description:
                fee.Description || "",
            Amount:
                fee.Amount ?? "",
            Currency:
                fee.Currency || "ZAR",
            Active:
                fee.Active ?? true
        });

        setFormErrors({});

        setDialogOpen(true);

    };


    // ==================================================
    // CLOSE DIALOG
    // ==================================================

    const handleCloseDialog = () => {

        if (saving) {
            return;
        }

        setDialogOpen(false);

        setEditingFee(null);

        setForm({
            ...defaultForm
        });

        setFormErrors({});

    };


    // ==================================================
    // FORM CHANGE
    // ==================================================

    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;


        setForm((previous) => ({
            ...previous,
            [name]: value
        }));


        if (formErrors[name]) {

            setFormErrors((previous) => ({
                ...previous,
                [name]: ""
            }));

        }

    };


    // ==================================================
    // ACTIVE CHANGE
    // ==================================================

    const handleActiveChange = (event) => {

        setForm((previous) => ({
            ...previous,
            Active: event.target.checked
        }));

    };


    // ==================================================
    // VALIDATE
    // ==================================================

    const validateForm = () => {

        const errors = {};


        if (!form.Code.trim()) {

            errors.Code =
                "Fee code is required.";

        }


        if (!form.Name.trim()) {

            errors.Name =
                "Fee name is required.";

        }


        if (
            form.Amount === "" ||
            Number(form.Amount) < 0
        ) {

            errors.Amount =
                "Enter a valid amount.";

        }


        if (!form.Currency.trim()) {

            errors.Currency =
                "Currency is required.";

        }


        setFormErrors(errors);

        return (
            Object.keys(errors).length === 0
        );

    };


    // ==================================================
    // SAVE
    // ==================================================

 const handleSave = async () => {

    if (!validateForm()) {
        return;
    }

    try {

        setSaving(true);
        setError("");

        const payload = {
            Code: form.Code.trim().toUpperCase(),
            Name: form.Name.trim(),
            Description: form.Description.trim() || null,
            Amount: Number(form.Amount),
            Currency: form.Currency.trim().toUpperCase(),
            Active: Boolean(form.Active)
        };

        console.log("Payment fee payload:", payload);

        if (editingFee) {

            await UpdatePaymentFee(
                editingFee._id,
                payload
            );

            setSuccess(
                "Payment fee updated successfully."
            );

        } else {

            console.log("BEFORE CREATE");

const response = await CreatePaymentFee(payload);

console.log("AFTER CREATE", response);


            setSuccess(
                "Payment fee created successfully."
            );
        }

        handleCloseDialog();

        await loadFees();

    } catch (err) {

        console.error(
            "handleSave:",
            err
        );

        setError(
            err?.response?.data?.message ||
            "Failed to save payment fee."
        );

    } finally {

        setSaving(false);

    }
};

 

    // ==================================================
    // STATUS CHANGE
    // ==================================================

    const handleStatusChange = async (fee) => {

        try {

            setError("");


            await UpdatePaymentFeeStatus(
                fee._id,
                !fee.Active
            );


            setSuccess(
                fee.Active
                    ? "Payment fee deactivated."
                    : "Payment fee activated."
            );


            await loadFees();

        } catch (err) {

            console.error(
                "handleStatusChange:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to update payment fee status."
            );

        }

    };


    // ==================================================
    // DELETE
    // ==================================================

    const handleDelete = async (fee) => {

        const confirmed =
            window.confirm(
                `Delete "${fee.Name}"?`
            );


        if (!confirmed) {
            return;
        }


        try {

            setError("");


            await DeletePaymentFee(
                fee._id
            );


            setSuccess(
                "Payment fee deleted successfully."
            );


            await loadFees();

        } catch (err) {

            console.error(
                "handleDelete:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to delete payment fee."
            );

        }

    };


    // ==================================================
    // FORMAT MONEY
    // ==================================================

    const formatAmount = (
        amount,
        currency
    ) => {

        const numericAmount =
            Number(amount || 0);


        try {

            return new Intl.NumberFormat(
                "en-ZA",
                {
                    style: "currency",
                    currency:
                        currency || "ZAR"
                }
            ).format(
                numericAmount
            );

        } catch {

            return `${currency || "ZAR"} ${numericAmount.toFixed(2)}`;

        }

    };


    // ==================================================
    // FORMAT DATE
    // ==================================================

    const formatDate = (date) => {

        if (!date) {
            return "—";
        }


        const parsed =
            new Date(date);


        if (
            Number.isNaN(
                parsed.getTime()
            )
        ) {

            return "—";

        }


        return parsed.toLocaleDateString(
            "en-ZA",
            {
                year: "numeric",
                month: "short",
                day: "numeric"
            }
        );

    };


    // ==================================================
    // CLOSE SNACKBARS
    // ==================================================

    const closeError = () => {
        setError("");
    };


    const closeSuccess = () => {
        setSuccess("");
    };


    // ==================================================
    // RENDER
    // ==================================================

    return (

        <Box className="payment-fees-page">

            {/* ==================================================
                PAGE HEADER
            ================================================== */}

            <Box className="payment-fees-header">

                <Box>

                    <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                    >

                        <Box className="payment-fees-title-icon">

                            <PaymentsOutlinedIcon />

                        </Box>

                        <Box>

                            <Typography
                                className="payment-fees-title"
                            >
                                Payment Fees
                            </Typography>

                            <Typography
                                className="payment-fees-subtitle"
                            >
                                Manage payment fees,
                                pricing and active
                                fee versions.
                            </Typography>

                        </Box>

                    </Stack>

                </Box>


                <Stack
                    direction="row"
                    spacing={1}
                >

                    <Button
                        variant="outlined"
                        startIcon={
                            <RefreshIcon />
                        }
                        onClick={loadFees}
                        disabled={loading}
                        className="payment-fees-refresh-button"
                    >
                        Refresh
                    </Button>


                    <Button
                        variant="contained"
                        startIcon={
                            <AddIcon />
                        }
                        onClick={handleAdd}
                        className="payment-fees-add-button"
                    >
                        Add Payment Fee
                    </Button>

                </Stack>

            </Box>


            {/* ==================================================
                SUMMARY
            ================================================== */}

            <Box className="payment-fees-summary">

                <Box className="payment-fees-summary-item">

                    <Typography
                        className="payment-fees-summary-label"
                    >
                        Total Fees
                    </Typography>

                    <Typography
                        className="payment-fees-summary-value"
                    >
                        {fees.length}
                    </Typography>

                </Box>


                <Box className="payment-fees-summary-divider" />


                <Box className="payment-fees-summary-item">

                    <Typography
                        className="payment-fees-summary-label"
                    >
                        Active
                    </Typography>

                    <Typography
                        className="payment-fees-summary-value payment-fees-active-value"
                    >
                        {
                            fees.filter(
                                (fee) =>
                                    fee.Active === true
                            ).length
                        }
                    </Typography>

                </Box>


                <Box className="payment-fees-summary-divider" />


                <Box className="payment-fees-summary-item">

                    <Typography
                        className="payment-fees-summary-label"
                    >
                        Inactive
                    </Typography>

                    <Typography
                        className="payment-fees-summary-value"
                    >
                        {
                            fees.filter(
                                (fee) =>
                                    fee.Active === false
                            ).length
                        }
                    </Typography>

                </Box>

            </Box>


            {/* ==================================================
                FILTER BAR
            ================================================== */}

            <Paper
                elevation={0}
                className="payment-fees-filter-card"
            >

                <Box className="payment-fees-search">

                    <SearchIcon
                        className="payment-fees-search-icon"
                    />

                    <input
                        type="text"
                        placeholder="Search by code, name or description..."
                        value={search}
                        onChange={(event) =>
                            setSearch(
                                event.target.value
                            )
                        }
                    />

                </Box>


                <FormControl
                    size="small"
                    className="payment-fees-status-filter"
                >

                    <InputLabel>
                        Status
                    </InputLabel>

                    <Select
                        value={statusFilter}
                        label="Status"
                        onChange={(event) =>
                            setStatusFilter(
                                event.target.value
                            )
                        }
                    >

                        <MenuItem value="ALL">
                            All Statuses
                        </MenuItem>

                        <MenuItem value="ACTIVE">
                            Active
                        </MenuItem>

                        <MenuItem value="INACTIVE">
                            Inactive
                        </MenuItem>

                    </Select>

                </FormControl>

            </Paper>


            {/* ==================================================
                TABLE
            ================================================== */}

            <Paper
                elevation={0}
                className="payment-fees-table-card"
            >

                <TableContainer>

                    <Table
                        stickyHeader
                        className="payment-fees-table"
                    >

                        <TableHead>

                            <TableRow>

                                <TableCell>
                                    Fee
                                </TableCell>

                                <TableCell>
                                    Description
                                </TableCell>

                                <TableCell>
                                    Amount
                                </TableCell>

                                <TableCell>
                                    Version
                                </TableCell>

                                <TableCell>
                                    Effective From
                                </TableCell>

                                <TableCell>
                                    Status
                                </TableCell>

                                <TableCell
                                    align="right"
                                >
                                    Actions
                                </TableCell>

                            </TableRow>

                        </TableHead>


                        <TableBody>

                            {loading ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={7}
                                    >

                                        <Box className="payment-fees-loading">

                                            <CircularProgress />

                                            <Typography
                                                color="text.secondary"
                                            >
                                                Loading payment
                                                fees...
                                            </Typography>

                                        </Box>

                                    </TableCell>

                                </TableRow>

                            ) : filteredFees.length === 0 ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={7}
                                    >

                                        <Box className="payment-fees-empty">

                                            <PaymentsOutlinedIcon />

                                            <Typography
                                                variant="h6"
                                            >
                                                No payment fees found
                                            </Typography>

                                            <Typography
                                                color="text.secondary"
                                            >
                                                {
                                                    search ||
                                                    statusFilter !== "ALL"
                                                        ? "Try changing your search or filter."
                                                        : "Create your first payment fee to get started."
                                                }
                                            </Typography>


                                            {!search &&
                                                statusFilter === "ALL" && (

                                                    <Button
                                                        variant="contained"
                                                        startIcon={
                                                            <AddIcon />
                                                        }
                                                        onClick={
                                                            handleAdd
                                                        }
                                                        sx={{
                                                            mt: 2
                                                        }}
                                                    >
                                                        Add Payment Fee
                                                    </Button>

                                                )}

                                        </Box>

                                    </TableCell>

                                </TableRow>

                            ) : (

                                filteredFees.map(
                                    (fee) => (

                                        <TableRow
                                            key={
                                                fee._id
                                            }
                                            hover
                                        >

                                            {/* FEE */}

                                            <TableCell>

                                                <Box>

                                                    <Typography
                                                        className="payment-fees-code"
                                                    >
                                                        {
                                                            fee.Code
                                                        }
                                                    </Typography>

                                                    <Typography
                                                        className="payment-fees-name"
                                                    >
                                                        {
                                                            fee.Name
                                                        }
                                                    </Typography>

                                                </Box>

                                            </TableCell>


                                            {/* DESCRIPTION */}

                                            <TableCell>

                                                <Typography
                                                    className="payment-fees-description"
                                                >
                                                    {
                                                        fee.Description ||
                                                        "No description"
                                                    }
                                                </Typography>

                                            </TableCell>


                                            {/* AMOUNT */}

                                            <TableCell>

                                                <Typography
                                                    className="payment-fees-amount"
                                                >
                                                    {
                                                        formatAmount(
                                                            fee.Amount,
                                                            fee.Currency
                                                        )
                                                    }
                                                </Typography>

                                            </TableCell>


                                            {/* VERSION */}

                                            <TableCell>

                                                <Chip
                                                    label={`v${fee.Version || 1}`}
                                                    size="small"
                                                    className="payment-fees-version"
                                                />

                                            </TableCell>


                                            {/* EFFECTIVE */}

                                            <TableCell>

                                                <Typography
                                                    className="payment-fees-date"
                                                >
                                                    {
                                                        formatDate(
                                                            fee.EffectiveFrom
                                                        )
                                                    }
                                                </Typography>

                                            </TableCell>


                                            {/* STATUS */}

                                            <TableCell>

                                                <Chip
                                                    label={
                                                        fee.Active
                                                            ? "Active"
                                                            : "Inactive"
                                                    }
                                                    size="small"
                                                    className={
                                                        fee.Active
                                                            ? "payment-fees-status-active"
                                                            : "payment-fees-status-inactive"
                                                    }
                                                />

                                            </TableCell>


                                            {/* ACTIONS */}

                                            <TableCell
                                                align="right"
                                            >

                                                <Stack
                                                    direction="row"
                                                    spacing={0.5}
                                                    justifyContent="flex-end"
                                                    alignItems="center"
                                                >

                                                    <Tooltip
                                                        title="Edit fee"
                                                    >

                                                        <IconButton
                                                            size="small"
                                                            onClick={() =>
                                                                handleEdit(
                                                                    fee
                                                                )
                                                            }
                                                            className="payment-fees-action-button"
                                                        >

                                                            <EditOutlinedIcon
                                                                fontSize="small"
                                                            />

                                                        </IconButton>

                                                    </Tooltip>


                                                    <Tooltip
                                                        title={
                                                            fee.Active
                                                                ? "Deactivate fee"
                                                                : "Activate fee"
                                                        }
                                                    >

                                                        <Switch
                                                            checked={
                                                                Boolean(
                                                                    fee.Active
                                                                )
                                                            }
                                                            onChange={() =>
                                                                handleStatusChange(
                                                                    fee
                                                                )
                                                            }
                                                            size="small"
                                                        />

                                                    </Tooltip>


                                                    <Tooltip
                                                        title="Delete fee"
                                                    >

                                                        <IconButton
                                                            size="small"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    fee
                                                                )
                                                            }
                                                            className="payment-fees-delete-button"
                                                        >

                                                            <DeleteIcon
                                                                fontSize="small"
                                                            />

                                                        </IconButton>

                                                    </Tooltip>


                                                    <IconButton
                                                        size="small"
                                                    >

                                                        <MoreVertIcon
                                                            fontSize="small"
                                                        />

                                                    </IconButton>

                                                </Stack>

                                            </TableCell>

                                        </TableRow>

                                    )
                                )

                            )}

                        </TableBody>

                    </Table>

                </TableContainer>

            </Paper>


            {/* ==================================================
                CREATE / EDIT DIALOG
            ================================================== */}

            <Dialog
                open={dialogOpen}
                onClose={handleCloseDialog}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>

                    <Typography
                        className="payment-fees-dialog-title"
                    >
                        {
                            editingFee
                                ? "Edit Payment Fee"
                                : "Create Payment Fee"
                        }
                    </Typography>

                    <Typography
                        className="payment-fees-dialog-subtitle"
                    >
                        {
                            editingFee
                                ? "Update the payment fee details."
                                : "Create a new payment fee for your clients."
                        }
                    </Typography>

                </DialogTitle>


                <DialogContent>

                    <Stack
                        spacing={2.5}
                        sx={{
                            mt: 1
                        }}
                    >

                        <TextField
                            label="Fee Code"
                            name="Code"
                            value={form.Code}
                            onChange={handleChange}
                            error={
                                Boolean(
                                    formErrors.Code
                                )
                            }
                            helperText={
                                formErrors.Code ||
                                "Example: APPLICATION_FEE"
                            }
                            fullWidth
                            disabled={
                                Boolean(editingFee)
                            }
                        />


                        <TextField
                            label="Fee Name"
                            name="Name"
                            value={form.Name}
                            onChange={handleChange}
                            error={
                                Boolean(
                                    formErrors.Name
                                )
                            }
                            helperText={
                                formErrors.Name
                            }
                            fullWidth
                        />


                        <TextField
                            label="Description"
                            name="Description"
                            value={
                                form.Description
                            }
                            onChange={handleChange}
                            multiline
                            minRows={3}
                            fullWidth
                        />


                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row"
                            }}
                            spacing={2}
                        >

                            <TextField
                                label="Amount"
                                name="Amount"
                                type="number"
                                value={
                                    form.Amount
                                }
                                onChange={
                                    handleChange
                                }
                                error={
                                    Boolean(
                                        formErrors.Amount
                                    )
                                }
                                helperText={
                                    formErrors.Amount
                                }
                                inputProps={{
                                    min: 0,
                                    step: "0.01"
                                }}
                                fullWidth
                            />


                            <TextField
                                label="Currency"
                                name="Currency"
                                value={
                                    form.Currency
                                }
                                onChange={
                                    handleChange
                                }
                                error={
                                    Boolean(
                                        formErrors.Currency
                                    )
                                }
                                helperText={
                                    formErrors.Currency ||
                                    "Example: ZAR"
                                }
                                fullWidth
                            />

                        </Stack>


                        <Box className="payment-fees-active-setting">

                            <Box>

                                <Typography
                                    fontWeight={600}
                                >
                                    Active Fee
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Allow this fee to be
                                    displayed and used.
                                </Typography>

                            </Box>


                            <Switch
                                checked={
                                    Boolean(
                                        form.Active
                                    )
                                }
                                onChange={
                                    handleActiveChange
                                }
                            />

                        </Box>

                    </Stack>

                </DialogContent>


                <DialogActions>

                    <Button
                        onClick={
                            handleCloseDialog
                        }
                        disabled={saving}
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="contained"
                        onClick={
                            handleSave
                        }
                        disabled={saving}
                    >

                        {saving ? (

                            <CircularProgress
                                size={22}
                                color="inherit"
                            />

                        ) : (

                            editingFee
                                ? "Save Changes"
                                : "Create Fee"

                        )}

                    </Button>

                </DialogActions>

            </Dialog>


            {/* ==================================================
                ERROR
            ================================================== */}

            <Snackbar
                open={
                    Boolean(error)
                }
                autoHideDuration={5000}
                onClose={closeError}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="error"
                    variant="filled"
                    onClose={closeError}
                >
                    {error}
                </Alert>

            </Snackbar>


            {/* ==================================================
                SUCCESS
            ================================================== */}

            <Snackbar
                open={
                    Boolean(success)
                }
                autoHideDuration={4000}
                onClose={closeSuccess}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="success"
                    variant="filled"
                    onClose={closeSuccess}
                >
                    {success}
                </Alert>

            </Snackbar>

        </Box>

    );

}
