import {
    Box,
    Button,
    Container,
    Grid,
    Typography
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import QuizIcon from "@mui/icons-material/Quiz";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import SavingsIcon from "@mui/icons-material/Savings";
import ChairIcon from "@mui/icons-material/Chair";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { Link } from "react-router-dom";

import ServiceCard from "../../Components/ServiceCard";

const services = [

    {
        title: "AI Recommendations",
        icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />,
        description:
            "Receive intelligent house recommendations tailored to your family's lifestyle and future plans."
    },

    {
        title: "Smart Questionnaire",
        icon: <QuizIcon sx={{ fontSize: 40 }} />,
        description:
            "Answer a guided questionnaire that helps our AI understand your ideal home."
    },

    {
        title: "House Concepts",
        icon: <ArchitectureIcon sx={{ fontSize: 40 }} />,
        description:
            "Generate beautiful architectural concepts based on your preferences."
    },

    {
        title: "Budget Planning",
        icon: <SavingsIcon sx={{ fontSize: 40 }} />,
        description:
            "Find designs that fit comfortably within your construction budget."
    },

    {
        title: "Interior Inspiration",
        icon: <ChairIcon sx={{ fontSize: 40 }} />,
        description:
            "Explore interior styles that perfectly complement your home."
    },

    {
        title: "Professional Reports",
        icon: <PictureAsPdfIcon sx={{ fontSize: 40 }} />,
        description:
            "Download AI recommendations and house concepts as polished PDF reports."
    }

];

export default function Services() {

    return (

        <Box
            sx={{
                py: {
                    xs: 8,
                    md: 12
                },
                bgcolor: "#F8FAFC"
            }}
        >

            <Container maxWidth="xl">

                <Typography
                    align="center"
                    color="primary"
                    sx={{
                        fontWeight: 700,
                        letterSpacing: 1
                    }}
                >

                    OUR SERVICES

                </Typography>

                <Typography
                    align="center"
                    sx={{
                        fontWeight: 800,
                        mb: 2,
                        lineHeight: 1.2,

                        fontSize: {
                            xs: "2rem",
                            sm: "2.6rem",
                            md: "3.3rem"
                        }
                    }}
                >

                    Artificial Intelligence

                    <Box
                        component="span"
                        sx={{
                            display: "block",
                            color: "primary.main"
                        }}
                    >

                        For Better Home Design

                    </Box>

                </Typography>

                <Typography
                    align="center"
                    color="text.secondary"
                    sx={{
                        maxWidth: 700,
                        mx: "auto",
                        mb: {
                            xs: 6,
                            md: 8
                        },
                        lineHeight: 1.8
                    }}
                >

                    Everything you need to design,
                    plan and visualize your future home
                    from one intelligent platform.

                </Typography>

                <Grid
                    container
                    spacing={{
                        xs: 3,
                        md: 4
                    }}
                >

                    {

                        services.map((service) => (

                            <Grid
                                key={service.title}
                                size={{
                                    xs: 12,
                                    sm: 6,
                                    lg: 4
                                }}
                            >

                                <ServiceCard {...service} />

                            </Grid>

                        ))

                    }

                </Grid>

                <Box
                    textAlign="center"
                    mt={{
                        xs: 6,
                        md: 8
                    }}
                >

                    <Button
                        component={Link}
                        to="/register"
                        variant="contained"
                        size="large"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                            px: 5,
                            py: 1.6,
                            borderRadius: 3
                        }}
                    >

                        Start Designing Your Home

                    </Button>

                </Box>

            </Container>

        </Box>

    );

}