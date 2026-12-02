import { useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Grid,
    Stack,
    Typography
} from "@mui/material";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ArchitectureRoundedIcon from "@mui/icons-material/ArchitectureRounded";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";

import "./QuestionnaireLanding.css";

const features = [
    {
        title: "AI Recommendations",
        icon: <AutoAwesomeRoundedIcon />,
        description:
            "Receive a personalized house recommendation based on your lifestyle, family needs and preferences."
    },
    {
        title: "House Concepts",
        icon: <ArchitectureRoundedIcon />,
        description:
            "Explore modern house concepts designed around your preferred spaces, style and property requirements."
    },
    {
        title: "Cost Estimate",
        icon: <PaidRoundedIcon />,
        description:
            "Get an estimated construction cost to help you understand your potential building budget."
    },
    {
        title: "Smart Planning",
        icon: <HomeRoundedIcon />,
        description:
            "Plan the ideal number of bedrooms, bathrooms, living areas and other spaces for your household."
    }
];

const steps = [
    {
        number: "01",
        title: "Tell us about yourself",
        description: "Share basic information about your household and lifestyle."
    },
    {
        number: "02",
        title: "Describe your property",
        description: "Tell us about your land, preferred location and property requirements."
    },
    {
        number: "03",
        title: "Complete the questionnaire",
        description: "Answer a few simple questions about your dream home."
    },
    {
        number: "04",
        title: "Get your recommendation",
        description: "Receive a personalized recommendation based on your answers."
    }
];

export default function QuestionnaireLanding() {
    const navigate = useNavigate();

    const handleStart = () => {
        navigate("/client/questionnaire");
    };

    return (
        <Box className="questionnaire-landing">
            {/* Hero */}
            <Box className="questionnaire-hero">
                <Container maxWidth="lg">
                    <Grid
                        container
                        spacing={{ xs: 5, md: 8 }}
                        alignItems="center"
                    >
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Stack
                                spacing={3}
                                className="questionnaire-hero-content"
                            >
                                <Chip
                                    icon={<AutoAwesomeRoundedIcon />}
                                    label="AI-Powered Home Planning"
                                    className="questionnaire-badge"
                                />

                                <Typography
                                    component="h1"
                                    className="questionnaire-hero-title"
                                >
                                    Design a home that
                                    <span> feels like yours.</span>
                                </Typography>

                                <Typography className="questionnaire-hero-description">
                                    Tell us what you need in your dream home
                                    and our intelligent questionnaire will help
                                    create a personalized house recommendation
                                    for you and your family.
                                </Typography>

                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={2}
                                    alignItems={{ xs: "stretch", sm: "center" }}
                                >
                                    <Button
                                        variant="contained"
                                        size="large"
                                        onClick={handleStart}
                                        endIcon={<ArrowForwardRoundedIcon />}
                                        className="questionnaire-primary-button"
                                    >
                                        Start Questionnaire
                                    </Button>

                                    <Button
                                        variant="text"
                                        size="large"
                                        onClick={() =>
                                            document
                                                .getElementById(
                                                    "questionnaire-features"
                                                )
                                                ?.scrollIntoView({
                                                    behavior: "smooth"
                                                })
                                        }
                                        endIcon={<ArrowDownwardRoundedIcon />}
                                        className="questionnaire-secondary-button"
                                    >
                                        Learn More
                                    </Button>
                                </Stack>

                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={2}
                                    className="questionnaire-trust-list"
                                >
                                    <Stack direction="row" spacing={1}>
                                        <CheckCircleRoundedIcon />
                                        <Typography>
                                            Simple questionnaire
                                        </Typography>
                                    </Stack>

                                    <Stack direction="row" spacing={1}>
                                        <CheckCircleRoundedIcon />
                                        <Typography>
                                            Personalized results
                                        </Typography>
                                    </Stack>

                                    <Stack direction="row" spacing={1}>
                                        <CheckCircleRoundedIcon />
                                        <Typography>
                                            Smart planning
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Grid>

                        <Grid size={{ xs: 12, md: 5 }}>
                            <Box className="questionnaire-hero-card">
                                <Box className="hero-card-glow" />

                                <Box className="hero-house-icon">
                                    <HomeRoundedIcon />
                                </Box>

                                <Typography
                                    variant="h4"
                                    fontWeight={800}
                                    className="hero-card-title"
                                >
                                    Your Dream Home
                                </Typography>

                                <Typography className="hero-card-text">
                                    Start with a few questions. Finish with a
                                    clearer vision of the home you want.
                                </Typography>

                                <Box className="hero-card-lines">
                                    <Box />
                                    <Box />
                                    <Box />
                                </Box>

                                <Stack spacing={1.5} mt={3}>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography>Bedrooms</Typography>
                                        <Typography fontWeight={700}>
                                            Your choice
                                        </Typography>
                                    </Stack>

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography>Living spaces</Typography>
                                        <Typography fontWeight={700}>
                                            Personalized
                                        </Typography>
                                    </Stack>

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography>Budget</Typography>
                                        <Typography fontWeight={700}>
                                            Estimated
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Features */}
            <Box
                id="questionnaire-features"
                className="questionnaire-section"
            >
                <Container maxWidth="lg">
                    <Stack
                        spacing={1.5}
                        alignItems="center"
                        textAlign="center"
                        className="section-heading"
                    >
                        <Typography
                            component="h2"
                            variant="h3"
                            fontWeight={800}
                        >
                            Everything starts with your needs
                        </Typography>

                        <Typography color="text.secondary" maxWidth={700}>
                            Our questionnaire collects the information needed
                            to help you plan a home that fits your lifestyle,
                            preferences and goals.
                        </Typography>
                    </Stack>

                    <Grid container spacing={3} mt={{ xs: 4, md: 5 }}>
                        {features.map((feature) => (
                            <Grid
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={feature.title}
                            >
                                <Card className="feature-card">
                                    <CardContent className="feature-card-content">
                                        <Box className="feature-icon">
                                            {feature.icon}
                                        </Box>

                                        <Typography
                                            variant="h6"
                                            fontWeight={800}
                                        >
                                            {feature.title}
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                            className="feature-description"
                                        >
                                            {feature.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* How it works */}
            <Box className="how-it-works-section">
                <Container maxWidth="lg">
                    <Stack
                        spacing={1.5}
                        alignItems="center"
                        textAlign="center"
                        className="section-heading"
                    >
                        <Typography
                            component="h2"
                            variant="h3"
                            fontWeight={800}
                        >
                            How it works
                        </Typography>

                        <Typography color="text.secondary" maxWidth={650}>
                            A simple four-step process takes you from your
                            ideas to a personalized home recommendation.
                        </Typography>
                    </Stack>

                    <Grid container spacing={3} mt={{ xs: 4, md: 6 }}>
                        {steps.map((step, index) => (
                            <Grid
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={step.number}
                            >
                                <Box className="step-card">
                                    <Typography className="step-number">
                                        {step.number}
                                    </Typography>

                                    <Box className="step-line" />

                                    <Typography
                                        variant="h6"
                                        fontWeight={800}
                                        mt={2}
                                    >
                                        {step.title}
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                        mt={1}
                                    >
                                        {step.description}
                                    </Typography>

                                    {index < steps.length - 1 && (
                                        <Box className="step-connector">
                                            <ArrowForwardRoundedIcon />
                                        </Box>
                                    )}
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* CTA */}
            <Box className="questionnaire-cta-section">
                <Container maxWidth="md">
                    <Stack
                        spacing={2.5}
                        alignItems="center"
                        textAlign="center"
                    >
                        <Box className="cta-icon">
                            <AutoAwesomeRoundedIcon />
                        </Box>

                        <Typography
                            component="h2"
                            variant="h3"
                            fontWeight={800}
                        >
                            Ready to plan your dream home?
                        </Typography>

                        <Typography
                            color="text.secondary"
                            maxWidth={650}
                        >
                            Take the questionnaire and start turning your
                            ideas into a smarter home plan.
                        </Typography>

                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleStart}
                            endIcon={<ArrowForwardRoundedIcon />}
                            className="questionnaire-primary-button"
                        >
                            Start Questionnaire
                        </Button>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}
