import { useNavigate } from "react-router-dom";

import {
    Box,
    Grid,
    Paper,
    Typography,
    Button,
    LinearProgress,
    Stack,
    Chip
} from "@mui/material";

import AssignmentIcon from "@mui/icons-material/Assignment";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import "./Dashboard.css";

export default function Dashboard() {

    const navigate = useNavigate();

    const questionnaireProgress = 40;

    return (
        <Box className="dashboard">


            {/* Overview */}
            <Box className="section-header">

                <Box>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >
                        Your Home Journey
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Track your progress from requirements to house plans.
                    </Typography>

                </Box>

            </Box>


            {/* Journey Cards */}
            <Grid
                container
                spacing={3}
                className="journey-grid"
            >

                {/* Questionnaire */}
                <Grid size={{ xs: 12, md: 4 }}>

                    <Paper className="dashboard-card active-card">

                        <Box className="card-top">

                            <Box className="icon-container primary-icon">

                                <AssignmentIcon />

                            </Box>

                            <Chip
                                label={`${questionnaireProgress}% Complete`}
                                size="small"
                                className="progress-chip"
                            />

                        </Box>

                        <Typography
                            variant="h6"
                            className="card-title"
                        >
                            Questionnaire
                        </Typography>

                        <Typography
                            className="card-description"
                        >
                            Tell us about your lifestyle, requirements,
                            budget and dream home.
                        </Typography>

                        <Box className="progress-section">

                            <Box className="progress-label">

                                <Typography variant="body2">
                                    Your progress
                                </Typography>

                                <Typography
                                    variant="body2"
                                    fontWeight={700}
                                >
                                    {questionnaireProgress}%
                                </Typography>

                            </Box>

                            <LinearProgress
                                variant="determinate"
                                value={questionnaireProgress}
                                className="questionnaire-progress"
                            />

                        </Box>

                        <Button
                            variant="contained"
                            fullWidth
                            className="card-button primary-button"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() =>
                                navigate("/client/questionnaire")
                            }
                        >
                            Continue Questionnaire
                        </Button>

                    </Paper>

                </Grid>


                {/* AI Recommendation */}
                <Grid size={{ xs: 12, md: 4 }}>

                    <Paper className="dashboard-card disabled-card">

                        <Box className="card-top">

                            <Box className="icon-container ai-icon">

                                <AutoAwesomeIcon />

                            </Box>

                            <Chip
                                icon={<AccessTimeIcon />}
                                label="Coming Soon"
                                size="small"
                                className="coming-chip"
                            />

                        </Box>

                        <Typography
                            variant="h6"
                            className="card-title"
                        >
                            AI Recommendation
                        </Typography>

                        <Typography
                            className="card-description"
                        >
                            Receive personalised house recommendations
                            based on your questionnaire answers.
                        </Typography>

                        <Box className="feature-status">

                            <AutoAwesomeIcon />

                            <Typography variant="body2">
                                Personalised AI-powered suggestions
                            </Typography>

                        </Box>

                        <Button
                            fullWidth
                            variant="outlined"
                            disabled
                            className="card-button"
                        >
                            Coming Soon
                        </Button>

                    </Paper>

                </Grid>


                {/* House Plans */}
                <Grid size={{ xs: 12, md: 4 }}>

                    <Paper className="dashboard-card active-card">

                        <Box className="card-top">

                            <Box className="icon-container house-icon">

                                <HomeWorkIcon />

                            </Box>

                            <Chip
                                label="Available"
                                size="small"
                                className="progress-chip"
                            />

                        </Box>

                        <Typography
                            variant="h6"
                            className="card-title"
                        >
                            House Plans
                        </Typography>

                        <Typography
                            className="card-description"
                        >
                            Track your architect's progress and download
                            your completed house-plan design.
                        </Typography>

                        <Box className="feature-status">

                            <CheckCircleIcon />

                            <Typography variant="body2">
                                View your latest house-plan status and available files
                            </Typography>

                        </Box>

                        <Button
                            fullWidth
                            variant="contained"
                            className="card-button primary-button"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => navigate("/client/house-plan")}
                        >
                            View House Plan
                        </Button>

                    </Paper>

                </Grid>

            </Grid>


            {/* Recent Activity */}
            <Paper className="activity-card">

                <Box className="activity-header">

                    <Box>

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            Recent Activity
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Keep track of your house planning progress.
                        </Typography>

                    </Box>

                </Box>


                <Stack className="activity-list">

                    <Box className="activity-item">

                        <Box className="activity-icon completed">

                            <CheckCircleIcon />

                        </Box>

                        <Box className="activity-content">

                            <Typography fontWeight={600}>
                                Questionnaire draft saved
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Your questionnaire progress has been saved.
                            </Typography>

                        </Box>

                        <Chip
                            label="Saved"
                            size="small"
                            className="saved-chip"
                        />

                    </Box>


                    <Box className="activity-item">

                        <Box className="activity-icon pending">

                            <AutoAwesomeIcon />

                        </Box>

                        <Box className="activity-content">

                            <Typography fontWeight={600}>
                                AI recommendation
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Complete and submit your questionnaire
                                to unlock recommendations.
                            </Typography>

                        </Box>

                        <Chip
                            label="Pending"
                            size="small"
                            className="pending-chip"
                        />

                    </Box>


                    <Box className="activity-item">

                        <Box className="activity-icon pending">

                            <HomeWorkIcon />

                        </Box>

                        <Box className="activity-content">

                            <Typography fontWeight={600}>
                                House plans
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Your generated concepts will appear here
                                once your recommendation is ready.
                            </Typography>

                        </Box>

                        <Chip
                            label="Pending"
                            size="small"
                            className="pending-chip"
                        />

                    </Box>

                </Stack>

            </Paper>

        </Box>
    );
}

