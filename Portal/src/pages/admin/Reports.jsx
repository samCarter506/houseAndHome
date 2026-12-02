import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {
    DownloadRounded,
    PrintRounded,
    RefreshRounded,
    AssessmentRounded
} from "@mui/icons-material";
import { GetReport } from "../../Services/ReportApi";
import "./Reports.css";

const reportTypes = [
    { value: "applications", label: "Applications" },
    { value: "payments", label: "Payments" },
    { value: "houseplans", label: "House Plans" },
    { value: "users", label: "Users" }
];

const getClient = record => {
    const user = record.UserId || {};
    return [user.FirstName, user.LastName].filter(Boolean).join(" ") || user.UserID || "—";
};

const formatDate = value => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-ZA");
};

const columnsByType = {
    applications: [
        { key: "client", label: "Applicant" },
        { key: "email", label: "Email" },
        { key: "status", label: "Application Status" },
        { key: "payment", label: "Payment Status" },
        { key: "date", label: "Submitted" }
    ],
    payments: [
        { key: "reference", label: "Payment Reference" },
        { key: "client", label: "Customer" },
        { key: "amount", label: "Amount" },
        { key: "status", label: "Payment Status" },
        { key: "date", label: "Date" }
    ],
    houseplans: [
        { key: "client", label: "Client" },
        { key: "status", label: "Plan Status" },
        { key: "application", label: "Application Status" },
        { key: "file", label: "Design File" },
        { key: "date", label: "Uploaded" }
    ],
    users: [
        { key: "userId", label: "User ID" },
        { key: "client", label: "Full Name" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "active", label: "Account" },
        { key: "date", label: "Registered" }
    ]
};

function mapRecord(type, record) {
    const user = record.UserId || {};

    if (type === "applications") {
        return {
            client: getClient(record),
            email: user.Email || "—",
            status: record.Status || "—",
            payment: record.PaymentStatus || "—",
            date: formatDate(record.SubmittedAt)
        };
    }

    if (type === "payments") {
        return {
            reference: record.PaymentID || "—",
            client: getClient(record),
            amount: `${record.Currency || ""} ${Number(record.Amount || 0).toLocaleString("en-ZA")}`.trim(),
            status: record.Status || "—",
            date: formatDate(record.PaidAt || record.createdAt)
        };
    }

    if (type === "houseplans") {
        return {
            client: getClient(record),
            status: record.Status || "—",
            application: record.QuestionnaireId?.Status || "—",
            file: record.DesignFile?.OriginalName || "Not uploaded",
            date: formatDate(record.UploadedAt)
        };
    }

    return {
        userId: record.UserID || "—",
        client: [record.FirstName, record.LastName].filter(Boolean).join(" ") || "—",
        email: record.Email || "—",
        phone: record.PhoneNumber || "—",
        active: record.Active ? "Active" : "Inactive",
        date: formatDate(record.CreateDate)
    };
}

function csvEscape(value) {
    const text = String(value ?? "");
    // Prevent spreadsheet formula injection in exported data.
    const safe = /^[=+@\-\t\r]/.test(text) ? `'${text}` : text;
    return `"${safe.replace(/"/g, '""')}"`;
}

export default function Reports() {
    const [type, setType] = useState("applications");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const columns = columnsByType[type];
    const rows = useMemo(
        () => records.map(record => mapRecord(type, record)),
        [records, type]
    );

    const loadReport = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await GetReport({ type, startDate, endDate });
            setRecords(response?.data || []);
        } catch (requestError) {
            console.error("Report loading error:", requestError);
            setError(
                requestError?.response?.data?.message ||
                "Unable to generate this report."
            );
            setRecords([]);
        } finally {
            setLoading(false);
        }
    }, [type, startDate, endDate]);

    useEffect(() => {
        loadReport();
    }, [loadReport]);

    const exportCsv = () => {
        if (!rows.length) return;

        const header = columns.map(column => csvEscape(column.label)).join(",");
        const body = rows.map(row =>
            columns.map(column => csvEscape(row[column.key])).join(",")
        );
        const csv = [header, ...body].join("\r\n");
        const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `houseandhome-${type}-report.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    return (
        <Box className="hh-reports-page">
            <Box className="hh-reports-header">
                <Box>
                    <Typography variant="h4">Reports</Typography>
                    <Typography>
                        Generate operational reports from your HouseAndHome records.
                    </Typography>
                </Box>
                <AssessmentRounded className="hh-reports-heading-icon" />
            </Box>

            {error && <Alert severity="error" className="hh-reports-alert">{error}</Alert>}

            <Card className="hh-reports-filter-card" elevation={0}>
                <CardContent>
                    <Typography className="hh-reports-section-title">Report filters</Typography>
                    <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                select
                                fullWidth
                                label="Report type"
                                value={type}
                                onChange={event => setType(event.target.value)}
                            >
                                {reportTypes.map(item => (
                                    <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <TextField
                                fullWidth
                                type="date"
                                label="Start date"
                                value={startDate}
                                onChange={event => setStartDate(event.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <TextField
                                fullWidth
                                type="date"
                                label="End date"
                                value={endDate}
                                onChange={event => setEndDate(event.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2 }}>
                            <Button
                                fullWidth
                                variant="contained"
                                startIcon={<RefreshRounded />}
                                onClick={loadReport}
                                disabled={loading}
                                className="hh-reports-generate"
                            >
                                Generate
                            </Button>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Box className="hh-reports-results-heading">
                <Box>
                    <Typography className="hh-reports-section-title">
                        {reportTypes.find(item => item.value === type)?.label} report
                    </Typography>
                    <Typography className="hh-reports-count">
                        {loading ? "Retrieving records..." : `${records.length.toLocaleString("en-ZA")} records found`}
                    </Typography>
                </Box>
                <Box className="hh-reports-actions">
                    <Button
                        variant="outlined"
                        startIcon={<DownloadRounded />}
                        onClick={exportCsv}
                        disabled={loading || rows.length === 0}
                    >
                        Export CSV
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<PrintRounded />}
                        onClick={() => window.print()}
                        disabled={loading || rows.length === 0}
                    >
                        Print
                    </Button>
                </Box>
            </Box>

            <Card className="hh-reports-table-card" elevation={0}>
                {loading ? (
                    <Box className="hh-reports-loading">
                        <CircularProgress />
                        <Typography>Generating report...</Typography>
                    </Box>
                ) : rows.length === 0 ? (
                    <Box className="hh-reports-empty">
                        No records match the selected report and date range.
                    </Box>
                ) : (
                    <TableContainer component={Paper} elevation={0}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    {columns.map(column => (
                                        <TableCell key={column.key}>{column.label}</TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.map((row, index) => (
                                    <TableRow key={records[index]._id || index} hover>
                                        {columns.map(column => (
                                            <TableCell key={column.key}>{row[column.key] || "—"}</TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Card>
            <Typography className="hh-reports-footnote">
                Reports are generated from current database records. CSV exports include the filtered results shown above.
            </Typography>
        </Box>
    );
}
