import React from "react";

import {
    Box,
    Container,
    Grid,
    Typography,
    IconButton,
    Stack
} from "@mui/material";

import {
    Architecture,
    Facebook,
    Instagram,
    LinkedIn,
    Email,
    Phone,
    LocationOn
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";


export default function Footer() {

    const navigate = useNavigate();

    const currentYear =
        new Date().getFullYear();


    return (

        <Box
            component="footer"
            sx={{
                backgroundColor: "#263238",

                color: "#FFFFFF",

                mt: "auto",

                pt: 7,

                pb: 3
            }}
        >

            <Container maxWidth="xl">

                <Grid container spacing={5}>

                    {/* =================================
                        COMPANY
                    ================================= */}

                    <Grid
                        size={{
                            xs: 12,
                            md: 4
                        }}
                    >

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            mb={2}
                        >

                            <Architecture
                                sx={{
                                    fontSize: 35,
                                    color: "#03A9F4"
                                }}
                            />

                            <Typography
                                variant="h5"
                                fontWeight={800}
                            >

                                HOUSE & HOME

                            </Typography>

                        </Stack>


                        <Typography
                            sx={{
                                color: "#B0BEC5",

                                maxWidth: 380,

                                lineHeight: 1.8
                            }}
                        >

                            We help homeowners transform
                            their ideas into personalized
                            house concepts and intelligent
                            home planning solutions.

                        </Typography>


                        {/* SOCIAL MEDIA */}

                        <Stack
                            direction="row"
                            spacing={1}
                            mt={3}
                        >

                            <IconButton
                                sx={{
                                    color: "#FFFFFF",

                                    border:
                                        "1px solid rgba(255,255,255,0.2)"
                                }}
                            >

                                <Facebook />

                            </IconButton>


                            <IconButton
                                sx={{
                                    color: "#FFFFFF",

                                    border:
                                        "1px solid rgba(255,255,255,0.2)"
                                }}
                            >

                                <Instagram />

                            </IconButton>


                            <IconButton
                                sx={{
                                    color: "#FFFFFF",

                                    border:
                                        "1px solid rgba(255,255,255,0.2)"
                                }}
                            >

                                <LinkedIn />

                            </IconButton>

                        </Stack>

                    </Grid>


                    {/* =================================
                        QUICK LINKS
                    ================================= */}

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: 2
                        }}
                    >

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            mb={2}
                        >

                            Quick Links

                        </Typography>


                        <Stack spacing={1.5}>

                            <Typography
                                sx={{
                                    cursor: "pointer",
                                    color: "#B0BEC5",

                                    "&:hover": {
                                        color:
                                            "#03A9F4"
                                    }
                                }}

                                onClick={() =>
                                    navigate("/client")
                                }
                            >

                                Home

                            </Typography>


                            <Typography
                                sx={{
                                    cursor: "pointer",
                                    color: "#B0BEC5",

                                    "&:hover": {
                                        color:
                                            "#03A9F4"
                                    }
                                }}

                                onClick={() =>
                                    navigate(
                                        "/client/dashboard"
                                    )
                                }
                            >

                                Dashboard

                            </Typography>


                            <Typography
                                sx={{
                                    cursor: "pointer",
                                    color: "#B0BEC5",

                                    "&:hover": {
                                        color:
                                            "#03A9F4"
                                    }
                                }}

                                onClick={() =>
                                    navigate(
                                        "/client/questionnaire"
                                    )
                                }
                            >

                                My Application

                            </Typography>


                            <Typography
                                sx={{
                                    cursor: "pointer",
                                    color: "#B0BEC5",

                                    "&:hover": {
                                        color:
                                            "#03A9F4"
                                    }
                                }}
                            >

                                My House Plan

                            </Typography>

                        </Stack>

                    </Grid>


                    {/* =================================
                        CLIENT SERVICES
                    ================================= */}

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: 3
                        }}
                    >

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            mb={2}
                        >

                            Our Process

                        </Typography>


                        <Stack spacing={1.5}>

                            <Typography
                                color="#B0BEC5"
                            >

                                1. Complete Questionnaire

                            </Typography>


                            <Typography
                                color="#B0BEC5"
                            >

                                2. Application Review

                            </Typography>


                            <Typography
                                color="#B0BEC5"
                            >

                                3. Application Approval

                            </Typography>


                            <Typography
                                color="#B0BEC5"
                            >

                                4. AI House Plan Generation

                            </Typography>


                            <Typography
                                color="#B0BEC5"
                            >

                                5. Review Your House Plan

                            </Typography>

                        </Stack>

                    </Grid>


                    {/* =================================
                        CONTACT
                    ================================= */}

                    <Grid
                        size={{
                            xs: 12,
                            md: 3
                        }}
                    >

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            mb={2}
                        >

                            Contact Us

                        </Typography>


                        <Stack spacing={2}>

                            <Box
                                sx={{
                                    display: "flex",

                                    gap: 1.5,

                                    alignItems:
                                        "flex-start"
                                }}
                            >

                                <LocationOn
                                    sx={{
                                        color:
                                            "#03A9F4"
                                    }}
                                />

                                <Typography
                                    color="#B0BEC5"
                                >

                                    Johannesburg,
                                    South Africa

                                </Typography>

                            </Box>


                            <Box
                                sx={{
                                    display: "flex",

                                    gap: 1.5,

                                    alignItems:
                                        "center"
                                }}
                            >

                                <Phone
                                    sx={{
                                        color:
                                            "#03A9F4"
                                    }}
                                />

                                <Typography
                                    color="#B0BEC5"
                                >

                                    +27 00 000 0000

                                </Typography>

                            </Box>


                            <Box
                                sx={{
                                    display: "flex",

                                    gap: 1.5,

                                    alignItems:
                                        "center"
                                }}
                            >

                                <Email
                                    sx={{
                                        color:
                                            "#03A9F4"
                                    }}
                                />

                                <Typography
                                    color="#B0BEC5"
                                >

                                    info@houseandhome.co.za

                                </Typography>

                            </Box>

                        </Stack>

                    </Grid>

                </Grid>


                {/* =================================
                    COPYRIGHT
                ================================= */}

                <Box
                    sx={{
                        borderTop:
                            "1px solid rgba(255,255,255,0.1)",

                        mt: 6,

                        pt: 3,

                        textAlign: "center"
                    }}
                >

                    <Typography
                        variant="body2"
                        color="#90A4AE"
                    >

                        © {currentYear} House & Home.
                        All rights reserved.

                    </Typography>

                </Box>

            </Container>

        </Box>

    );

}