import { useCallback, useEffect, useState } from "react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
    Grid,
    LinearProgress,
    Stack,
    Typography
} from "@mui/material";
import {
    PeopleAltRounded,
    AssignmentRounded,
    PaymentsRounded,
    HomeWorkRounded,
    RefreshRounded,
    CheckCircleRounded,
    PendingActionsRounded,
    CancelRounded,
    ArrowForwardRounded
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { GetStats } from "../../Services/StatsApi";
import "./dashboard.css";

const money = (amount, currency = "ZAR") =>
    new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency,
        maximumFractionDigits: 0
    }).format(Number(amount || 0));

function MetricCard({ title, value, helper, icon, color }) {
    return (
        <Card className="hh-admin-metric" elevation={0}>
            <CardContent>
                <Box className="hh-admin-metric-top">
                    <Box>
                        <Typography className="hh-admin-muted">{title}</Typography>
                        <Typography className="hh-admin-metric-value">{value}</Typography>
                        <Typography className="hh-admin-helper">{helper}</Typography>
                    </Box>
                    <Avatar className="hh-admin-metric-icon" sx={{ bgcolor: color }}>
                        {icon}
                    </Avatar>
                </Box>
            </CardContent>
        </Card>
    );
}

function StatusProgress({ label, count = 0, total = 0, color }) {
    const percentage = total ? Math.min((Number(count) / total) * 100, 100) : 0;

    return (
        <Box className="hh-admin-status-row">
            <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">{label}</Typography>
                <Typography variant="body2" fontWeight={700}>{count}</Typography>
            </Stack>
            <LinearProgress
                variant="determinate"
                value={percentage}
                sx={{ "& .MuiLinearProgress-bar": { backgroundColor: color } }}
            />
        </Box>
    );
}

export default function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadStats = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await GetStats();
            setDashboard(response?.data ?? response ?? {});
        } catch (requestError) {
            console.error("Dashboard statistics error:", requestError);
            setError(
                requestError?.response?.data?.message ||
                "Unable to load dashboard statistics."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadStats();
    }, [loadStats]);

    if (loading) {
        return (
            <Box className="hh-admin-dashboard-loading">
                <CircularProgress />
                <Typography>Loading dashboard...</Typography>
            </Box>
        );
    }

    if (error) {
        return (
            <Box className="hh-admin-dashboard">
                <Alert severity="error" className="hh-admin-dashboard-error">{error}</Alert>
                <Button variant="contained" startIcon={<RefreshRounded />} onClick={loadStats}>
                    Try again
                </Button>
            </Box>
        );
    }

    const totals = dashboard?.totals || {};
    const applicationStatuses = dashboard?.applicationStatuses || {};
    const paymentStatuses = dashboard?.paymentStatuses || {};
    const applicationTotal = Object.values(applicationStatuses)
        .reduce((sum, count) => sum + Number(count || 0), 0);
    const monthly = dashboard?.monthlyApplications || [];
    const maxMonthly = Math.max(...monthly.map(item => Number(item.value || 0)), 1);

    return (
        <Box className="hh-admin-dashboard">
            <Box className="hh-admin-dashboard-header">
                <Box>
                    <Typography variant="h4">Dashboard Overview</Typography>
                    <Typography>
                        A live overview of HouseAndHome applications, payments and house plans.
                    </Typography>
                </Box>
                <Button variant="outlined" startIcon={<RefreshRounded />} onClick={loadStats}>
                    Refresh
                </Button>
            </Box>

            <Grid container spacing={3} className="hh-admin-metrics">
                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <MetricCard title="Total Users" value={totals.users ?? 0}
                        helper="Registered accounts" color="#1976d2" icon={<PeopleAltRounded />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <MetricCard title="Applications" value={totals.applications ?? 0}
                        helper="Questionnaire records" color="#7c3aed" icon={<AssignmentRounded />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <MetricCard title="Successful Payments" value={totals.successfulPayments ?? 0}
                        helper="Confirmed transactions" color="#16a34a" icon={<PaymentsRounded />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <MetricCard title="House Plans" value={totals.housePlans ?? 0}
                        helper={`${totals.completedHousePlans ?? 0} completed`}
                        color="#ea580c" icon={<HomeWorkRounded />} />
                </Grid>
            </Grid>

            <Grid container spacing={3} className="hh-admin-panels">
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card className="hh-admin-panel" elevation={0}>
                        <CardContent>
                            <Typography className="hh-admin-panel-title">Payment Summary</Typography>
                            <Typography className="hh-admin-revenue">
                                {money(totals.revenue, dashboard?.currency || "ZAR")}
                            </Typography>
                            <Typography className="hh-admin-helper">
                                Successful ZAR payments only
                            </Typography>
                            <Divider className="hh-admin-divider" />
                            <Box className="hh-admin-payment-list">
                                <Box><CheckCircleRounded color="success" /><span>Successful</span><strong>{paymentStatuses.SUCCEEDED || 0}</strong></Box>
                                <Box><PendingActionsRounded color="warning" /><span>Processing</span><strong>{paymentStatuses.PROCESSING || 0}</strong></Box>
                                <Box><CancelRounded color="error" /><span>Failed</span><strong>{paymentStatuses.FAILED || 0}</strong></Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                    <Card className="hh-admin-panel" elevation={0}>
                        <CardContent>
                            <Typography className="hh-admin-panel-title">Applications by Month</Typography>
                            <Typography className="hh-admin-helper">Submitted applications over the latest six-month period</Typography>
                            <Divider className="hh-admin-divider" />
                            {monthly.length ? (
                                <Box className="hh-admin-chart">
                                    {monthly.map((item, index) => (
                                        <Box className="hh-admin-chart-column" key={`${item.label}-${index}`}>
                                            <Typography variant="caption">{item.value}</Typography>
                                            <Box className="hh-admin-chart-track">
                                                <Box
                                                    className="hh-admin-chart-bar"
                                                    style={{ height: `${Math.max((Number(item.value || 0) / maxMonthly) * 100, item.value ? 5 : 0)}%` }}
                                                />
                                            </Box>
                                            <Typography variant="caption">{item.label}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            ) : (
                                <Box className="hh-admin-empty">No application trend data is available yet.</Box>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Card className="hh-admin-panel" elevation={0}>
                        <CardContent>
                            <Typography className="hh-admin-panel-title">Application Status</Typography>
                            <Typography className="hh-admin-helper">Questionnaire workflow distribution</Typography>
                            <Divider className="hh-admin-divider" />
                            <StatusProgress label="Draft" count={applicationStatuses.Draft} total={applicationTotal} color="#94a3b8" />
                            <StatusProgress label="Submitted" count={applicationStatuses.Submitted} total={applicationTotal} color="#1976d2" />
                            <StatusProgress label="Under Review" count={applicationStatuses["Under Review"]} total={applicationTotal} color="#f59e0b" />
                            <StatusProgress label="Approved" count={applicationStatuses.Approved} total={applicationTotal} color="#16a34a" />
                            <StatusProgress label="Processing" count={applicationStatuses.Processing} total={applicationTotal} color="#0f766e" />
                            <StatusProgress label="Completed" count={applicationStatuses.Completed} total={applicationTotal} color="#15803d" />
                            <StatusProgress label="Rejected" count={applicationStatuses.Rejected} total={applicationTotal} color="#dc2626" />
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Card className="hh-admin-panel" elevation={0}>
                        <CardContent>
                            <Typography className="hh-admin-panel-title">House Plan Progress</Typography>
                            <Typography className="hh-admin-helper">Architectural design workflow</Typography>
                            <Divider className="hh-admin-divider" />
                            <StatusProgress label="Processing" count={totals.processingHousePlans} total={totals.housePlans} color="#f59e0b" />
                            <StatusProgress label="Completed" count={totals.completedHousePlans} total={totals.housePlans} color="#16a34a" />
                            <Box className="hh-admin-quick-links">
                                <Button component={Link} to="/admin/houseplans" endIcon={<ArrowForwardRounded />}>
                                    Manage house plans
                                </Button>
                                <Button component={Link} to="/admin/reports" endIcon={<ArrowForwardRounded />}>
                                    View reports
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
