import {
    Box,
    Grid,
    Typography
} from "@mui/material";

import house11 from "../assets/gallery/house11.jpg"
export default function AuthLayout({ title, subtitle, children }) {

    const backgroundImage = house11
        //"https://res.cloudinary.com/u68fyum8/image/upload/v1790100227/house12.jpg";

    return (
        <Grid
            container
            sx={{
                minHeight: "100vh"
            }}
        >

            {/* Left Side */}
            <Grid
                size={{
                    xs: 12,
                    md: 6
                }}
                sx={{
                    position: "relative",
                    display: {
                        xs: "none",
                        md: "block"
                    },
                    overflow: "hidden"
                }}
            >

                {/* Background Image */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: `
                            linear-gradient(
                                rgba(16,35,60,.78),
                                rgba(16,35,60,.78)
                            ),
                            url(${backgroundImage})
                        `,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                />

                {/* Content */}
                <Box
                    sx={{
                        position: "relative",
                        zIndex: 1,
                        color: "#fff",
                        p: {
                            md: 6,
                            lg: 8
                        },
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center"
                    }}
                >

                    <Typography
                        variant="h2"
                        fontWeight={800}
                        mb={3}
                        sx={{
                            fontSize: {
                                md: "3rem",
                                lg: "4rem"
                            }
                        }}
                    >
                        House & Home
                    </Typography>

                    <Typography
                        variant="h5"
                        sx={{
                            maxWidth: 520,
                            lineHeight: 1.5,
                            color: "rgba(255,255,255,.9)"
                        }}
                    >
                        Turn your vision into a home with professional
                        planning, architectural design and personalised
                        house plans.
                    </Typography>

                </Box>

            </Grid>

            {/* Right Side */}
            <Grid
                size={{
                    xs: 12,
                    md: 6
                }}
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    p: {
                        xs: 3,
                        sm: 5,
                        md: 6
                    },
                    bgcolor: "#F8FAFC"
                }}
            >

                <Box
                    sx={{
                        width: "100%",
                        maxWidth: 520
                    }}
                >

                    <Typography
                        variant="h3"
                        fontWeight={700}
                        mb={1}
                        sx={{
                            color: "#102a43",
                            fontSize: {
                                xs: "2rem",
                                sm: "2.5rem"
                            }
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mb={5}
                        sx={{
                            lineHeight: 1.6
                        }}
                    >
                        {subtitle}
                    </Typography>

                    {children}

                </Box>

            </Grid>

        </Grid>
    );
}

