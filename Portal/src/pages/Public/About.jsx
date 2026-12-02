import {
    Box,
    Button,
    Container,
    Grid,
    Stack,
    Typography
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import PaymentsIcon from "@mui/icons-material/Payments";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import AboutImage from "../../assets/house_plan.jpg";

import "./About.css";

const features = [
    "Modern Architectural Styles",
    "Budget-Friendly Planning",
    "Future Expansion Suggestions",
    "Secure Cloud Storage",
    "Downloadable House Plans"
];

const processSteps = [
    {
        icon: PaymentsIcon,
        title: "Submit & Pay",
        description:
            "Complete your house planning application and securely pay the required application fee."
    },
    {
        icon: ArchitectureIcon,
        title: "Professional Review",
        description:
            "Our team reviews your application and an architect begins preparing your house design."
    },
    {
        icon: DesignServicesIcon,
        title: "House Plan Design",
        description:
            "Your requirements are transformed into a professional house plan tailored to your needs."
    },
    {
        icon: CloudUploadIcon,
        title: "Receive Your Design",
        description:
            "Once completed, your house design is uploaded securely for you to view and access."
    }
];

export default function About() {

    return (
        <Box className="about-page">

            {/* ================= HERO ================= */}

            <Box className="about-hero">

                <Container maxWidth="xl">

                    <Box className="about-hero-content">

                        <Typography
                            className="about-eyebrow"
                        >
                            ABOUT HOUSE & HOME
                        </Typography>

                        <Typography
                            className="about-hero-title"
                        >
                            Turning Your Vision
                            <span> Into a Home</span>
                        </Typography>

                        <Typography className="about-hero-description">
                            House & Home helps homeowners turn their ideas,
                            requirements and lifestyle needs into professionally
                            planned house designs.
                        </Typography>

                    </Box>

                </Container>

            </Box>

            {/* ================= ABOUT SECTION ================= */}

            <Box className="about-section">

                <Container maxWidth="xl">

                    <Grid
                        container
                        spacing={{
                            xs: 5,
                            md: 9
                        }}
                        alignItems="center"
                    >

                        {/* Image */}

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <Box className="about-image-wrapper">

                                <Box
                                    component="img"
                                    src={AboutImage}
                                    alt="Professional house plan"
                                    className="about-image"
                                />

                                <Box className="about-image-card">

                                    <Typography className="about-image-card-number">
                                        01
                                    </Typography>

                                    <Typography className="about-image-card-title">
                                        Your Dream Home
                                    </Typography>

                                    <Typography className="about-image-card-text">
                                        Planned around your lifestyle,
                                        requirements and budget.
                                    </Typography>

                                </Box>

                            </Box>

                        </Grid>

                        {/* Content */}

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <Box className="about-content">

                                <Typography className="section-label">
                                    WHO WE ARE
                                </Typography>

                                <Typography className="section-title">
                                    Building Better Homes
                                    <span>
                                        Through Better Planning
                                    </span>
                                </Typography>

                                <Typography className="section-description">
                                    House & Home provides a structured way for
                                    homeowners to take their house ideas from
                                    an initial application to a professionally
                                    prepared house design.
                                </Typography>

                                <Typography className="section-description">
                                    We combine thoughtful planning, architectural
                                    expertise and secure digital services to make
                                    the house planning process easier and more
                                    transparent.
                                </Typography>

                                {/* Features */}

                                <Stack
                                    className="about-features"
                                    spacing={2}
                                >

                                    {features.map((item) => (

                                        <Stack
                                            key={item}
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="center"
                                            className="about-feature"
                                        >

                                            <CheckCircleIcon />

                                            <Typography>
                                                {item}
                                            </Typography>

                                        </Stack>

                                    ))}

                                </Stack>

                                <Button
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForwardIcon />}
                                    className="about-button"
                                >
                                    Learn More
                                </Button>

                            </Box>

                        </Grid>

                    </Grid>

                </Container>

            </Box>

            {/* ================= PROCESS ================= */}

            <Box className="about-process">

                <Container maxWidth="xl">

                    <Box className="process-header">

                        <Typography className="section-label">
                            HOW IT WORKS
                        </Typography>

                        <Typography className="process-title">
                            From Your Idea
                            <span> To Your House Plan</span>
                        </Typography>

                        <Typography className="process-description">
                            Our process is designed to make your journey from
                            application to completed house design simple and
                            easy to follow.
                        </Typography>

                    </Box>

                    <Grid
                        container
                        spacing={3}
                        className="process-grid"
                    >

                        {processSteps.map((step, index) => {

                            const Icon = step.icon;

                            return (
                                <Grid
                                    key={step.title}
                                    size={{
                                        xs: 12,
                                        sm: 6,
                                        md: 3
                                    }}
                                >

                                    <Box className="process-card">

                                        <Box className="process-number">
                                            0{index + 1}
                                        </Box>

                                        <Box className="process-icon">
                                            <Icon />
                                        </Box>

                                        <Typography className="process-card-title">
                                            {step.title}
                                        </Typography>

                                        <Typography className="process-card-description">
                                            {step.description}
                                        </Typography>

                                    </Box>

                                </Grid>
                            );

                        })}

                    </Grid>

                </Container>

            </Box>

            {/* ================= CTA ================= */}

            <Box className="about-cta">

                <Container maxWidth="lg">

                    <Box className="about-cta-content">

                        <Typography className="cta-title">
                            Ready to Start Planning Your Home?
                        </Typography>

                        <Typography className="cta-description">
                            Tell us what you need and take the first step
                            towards creating a house plan designed around you.
                        </Typography>

                        <Button
                            variant="contained"
                            size="large"
                            endIcon={<ArrowForwardIcon />}
                            className="cta-button"
                        >
                            Start Your Application
                        </Button>

                    </Box>

                </Container>

            </Box>

        </Box>
    );
}
