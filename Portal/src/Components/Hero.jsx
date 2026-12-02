import {
    Box,
    Button,
    Container,
    Grid,
    Stack,
    Typography
} from "@mui/material";

import { Link } from "react-router-dom";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import HouseImage from "../assets/modern_house.jpg";

import "./Hero.css";

export default function Hero() {
    return (
        <Box className="hero">

            <Container maxWidth="xl" className="hero-container">

                <Grid
                    container
                    className="hero-grid"
                    alignItems="center"
                >

                    {/* =================================
                        LEFT CONTENT
                    ================================= */}

                    <Grid
                        size={{ xs: 12, md: 6 }}
                        className="hero-content"
                    >

                        <Box className="hero-content-inner">

                            {/* Badge */}
                            <Box className="hero-badge">

                                <ArchitectureIcon />

                                <Typography component="span">
                                    Professional House Planning
                                </Typography>

                            </Box>


                            {/* Heading */}
                            <Typography
                                component="h1"
                                className="hero-title"
                            >
                                Design Your
                                <br />
                                <span>Dream Home</span>
                            </Typography>


                            {/* Description */}
                            <Typography
                                component="p"
                                className="hero-description"
                            >
                                Tell us what you want in your dream home
                                and submit your application. Our team will
                                review your requirements and a professional
                                architect will create a house design tailored
                                to your needs, lifestyle and budget.
                            </Typography>


                            {/* Buttons */}
                            <Stack
                                direction="row"
                                spacing={2}
                                className="hero-actions"
                            >

                                <Button
                                    component={Link}
                                    to="/register"
                                    variant="contained"
                                    endIcon={<ArrowForwardIcon />}
                                    className="hero-primary-button"
                                >
                                    Start Application
                                </Button>

                                <Button
                                    component={Link}
                                    to="/gallery"
                                    variant="outlined"
                                    className="hero-secondary-button"
                                >
                                    View Designs
                                </Button>

                            </Stack>


                            {/* Process */}
                            <Box className="hero-process">

                                <Box className="hero-process-item">

                                    <Box className="hero-process-icon">
                                        <CheckCircleIcon />
                                    </Box>

                                    <Box>
                                        <Typography className="hero-process-title">
                                            Submit
                                        </Typography>

                                        <Typography className="hero-process-text">
                                            Your requirements
                                        </Typography>
                                    </Box>

                                </Box>


                                <Box className="hero-process-divider" />


                                <Box className="hero-process-item">

                                    <Box className="hero-process-icon">
                                        <ArchitectureIcon />
                                    </Box>

                                    <Box>
                                        <Typography className="hero-process-title">
                                            Architect
                                        </Typography>

                                        <Typography className="hero-process-text">
                                            Designs your home
                                        </Typography>
                                    </Box>

                                </Box>


                                <Box className="hero-process-divider" />


                                <Box className="hero-process-item">

                                    <Box className="hero-process-icon">
                                        <CheckCircleIcon />
                                    </Box>

                                    <Box>
                                        <Typography className="hero-process-title">
                                            Receive
                                        </Typography>

                                        <Typography className="hero-process-text">
                                            Your house plan
                                        </Typography>
                                    </Box>

                                </Box>

                            </Box>

                        </Box>

                    </Grid>


                    {/* =================================
                        RIGHT IMAGE
                    ================================= */}

                    <Grid
                        size={{ xs: 12, md: 6 }}
                        className="hero-image-container"
                    >

                        <Box className="hero-image-wrapper">

                            <Box
                                component="img"
                                src={HouseImage}
                                alt="Modern contemporary house"
                                className="hero-image"
                            />

                 

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}