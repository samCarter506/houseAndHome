import { useState } from "react";
import { Link } from "react-router-dom";

import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Container,
    Stack,
    IconButton,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Box,
    Divider
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";

const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" }
];

export default function Navbar() {

    const [open, setOpen] = useState(false);

    return (

        <>

            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: "rgba(255,255,255,.92)",
                    backdropFilter: "blur(12px)",
                    color: "#37474F",
                    borderBottom: "1px solid #ECEFF1"
                }}
            >

                <Container maxWidth="xl">

                    <Toolbar
                        disableGutters
                        sx={{
                            minHeight: {
                                xs: 70,
                                md: 82
                            }
                        }}
                    >

                        <HomeIcon
                            sx={{
                                color: "primary.main",
                                mr: 1,
                                fontSize: 34
                            }}
                        />

                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 700,
                                flexGrow: 1,

                                fontSize: {
                                    xs: "1.2rem",
                                    md: "1.6rem"
                                }
                            }}
                        >
                            House & Home
                        </Typography>

                        {/* Desktop Navigation */}

                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{
                                display: {
                                    xs: "none",
                                    lg: "flex"
                                },
                                mr: 4
                            }}
                        >

                            {links.map((item) => (

                                <Button
                                    key={item.name}
                                    component={Link}
                                    to={item.path}
                                >
                                    {item.name}
                                </Button>

                            ))}

                        </Stack>

                        {/* Desktop Buttons */}

                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{
                                display: {
                                    xs: "none",
                                    md: "flex"
                                }
                            }}
                        >

                            <Button
                                component={Link}
                                to="/login"
                            >
                                Login
                            </Button>

                            <Button
                                component={Link}
                                to="/register"
                                variant="contained"
                                sx={{
                                    px: 3,
                                    borderRadius: 10
                                }}
                            >
                                Get Started
                            </Button>

                        </Stack>

                        {/* Mobile Menu */}

                        <IconButton
                            sx={{
                                display: {
                                    xs: "flex",
                                    md: "none"
                                }
                            }}
                            onClick={() => setOpen(true)}
                        >

                            <MenuIcon />

                        </IconButton>

                    </Toolbar>

                </Container>

            </AppBar>

            {/* Drawer */}

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
            >

                <Box
                    sx={{
                        width: 280
                    }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            p: 3
                        }}
                    >

                        <HomeIcon
                            color="primary"
                            sx={{ mr: 1 }}
                        />

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            House & Home
                        </Typography>

                    </Box>

                    <Divider />

                    <List>

                        {links.map((item) => (

                            <ListItemButton
                                key={item.name}
                                component={Link}
                                to={item.path}
                                onClick={() => setOpen(false)}
                            >

                                <ListItemText
                                    primary={item.name}
                                />

                            </ListItemButton>

                        ))}

                    </List>

                    <Divider />

                    <Box
                        sx={{
                            p: 2
                        }}
                    >

                        <Button
                            component={Link}
                            to="/login"
                            fullWidth
                            sx={{
                                mb: 2
                            }}
                            onClick={() => setOpen(false)}
                        >
                            Login
                        </Button>

                        <Button
                            component={Link}
                            to="/register"
                            variant="contained"
                            fullWidth
                            onClick={() => setOpen(false)}
                        >
                            Get Started
                        </Button>

                    </Box>

                </Box>

            </Drawer>

        </>

    );

}