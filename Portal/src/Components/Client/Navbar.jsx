import React, { useState } from "react";

import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider
} from "@mui/material";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";

import {
    Menu as MenuIcon,
    Home,
    Dashboard,
    Assignment,
    Architecture,

    Logout
} from "@mui/icons-material";

import {
    useNavigate,
    useLocation
} from "react-router-dom";


export default function Navbar() {

    const navigate = useNavigate();

    const location = useLocation();

    const [mobileOpen, setMobileOpen] =
        useState(false);


    const HandleNavigate = (path) => {

        navigate(path);

        setMobileOpen(false);

    };


    const navigationItems = [

        {
            label: "Home",
            icon: <Home />,
            path: "/client"
        },

        {
            label: "Dashboard",
            icon: <Dashboard />,
            path: "/client/dashboard"
        },

        {
            label: "My Application",
            icon: <Assignment />,
            path: "/client/questionnaire"
        },

        {
            label: "My House Plan",
            icon: <Architecture />,
            path: "/client/house-plan"
        },
        {
            label: "My Profile",
            icon: <PeopleAltRoundedIcon />,
            path: "/client/profile"
        }

    ];


    return (

        <>

            {/* ============================================
                DESKTOP NAVBAR
            ============================================ */}

            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    backgroundColor: "#263238",
                    borderBottom:
                        "1px solid rgba(255,255,255,0.08)"
                }}
            >

                <Toolbar
                    sx={{
                        maxWidth: "1400px",
                        width: "100%",
                        mx: "auto",
                        minHeight: "75px !important"
                    }}
                >

                    {/* LOGO */}

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            cursor: "pointer",
                            mr: "auto"
                        }}

                        onClick={() =>
                            HandleNavigate("/client")
                        }
                    >

                        <Architecture
                            sx={{
                                fontSize: 32,
                                color: "#03A9F4"
                            }}
                        />

                        <Box>

                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 800,
                                    letterSpacing: 1
                                }}
                            >

                                HOUSE & HOME

                            </Typography>

                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#B0BEC5",
                                    display: {
                                        xs: "none",
                                        sm: "block"
                                    }
                                }}
                            >

                                Build Your Dream Home

                            </Typography>

                        </Box>

                    </Box>


                    {/* DESKTOP NAVIGATION */}

                    <Box
                        sx={{
                            display: {
                                xs: "none",
                                md: "flex"
                            },

                            alignItems: "center",

                            gap: 1
                        }}
                    >

                        {navigationItems.map(item => (

                            <Button

                                key={item.path}

                                startIcon={item.icon}

                                onClick={() =>
                                    HandleNavigate(
                                        item.path
                                    )
                                }

                                sx={{
                                    color:
                                        location.pathname ===
                                        item.path
                                            ? "#03A9F4"
                                            : "#FFFFFF",

                                    fontWeight: 600,

                                    textTransform: "none",

                                    px: 2,

                                    "&:hover": {
                                        color: "#03A9F4",
                                        backgroundColor:
                                            "transparent"
                                    }
                                }}
                            >

                                {item.label}

                            </Button>

                        ))}


                        {/* LOGOUT */}

                        <Button

                            variant="outlined"

                            startIcon={<Logout />}

                            onClick={() => {

                                localStorage.removeItem(
                                    "token"
                                );

                                navigate("/login");

                            }}

                            sx={{
                                ml: 2,

                                color: "#FFFFFF",

                                borderColor:
                                    "#03A9F4",

                                textTransform:
                                    "none",

                                "&:hover": {

                                    borderColor:
                                        "#03A9F4",

                                    backgroundColor:
                                        "rgba(3,169,244,0.1)"

                                }
                            }}
                        >

                            Logout

                        </Button>

                    </Box>


                    {/* MOBILE MENU */}

                    <IconButton

                        sx={{
                            display: {
                                xs: "flex",
                                md: "none"
                            },

                            color: "#FFFFFF"
                        }}

                        onClick={() =>
                            setMobileOpen(true)
                        }
                    >

                        <MenuIcon />

                    </IconButton>

                </Toolbar>

            </AppBar>


            {/* ============================================
                MOBILE DRAWER
            ============================================ */}

            <Drawer

                anchor="right"

                open={mobileOpen}

                onClose={() =>
                    setMobileOpen(false)
                }

            >

                <Box
                    sx={{
                        width: 280,
                        height: "100%",
                        backgroundColor:
                            "#263238",
                        color: "#FFFFFF"
                    }}
                >

                    {/* DRAWER HEADER */}

                    <Box
                        sx={{
                            p: 3,

                            display: "flex",

                            alignItems: "center",

                            gap: 1
                        }}
                    >

                        <Architecture
                            sx={{
                                color: "#03A9F4",
                                fontSize: 32
                            }}
                        />

                        <Typography
                            variant="h6"
                            fontWeight={800}
                        >

                            HOUSE & HOME

                        </Typography>

                    </Box>


                    <Divider
                        sx={{
                            borderColor:
                                "rgba(255,255,255,0.1)"
                        }}
                    />


                    <List>

                        {navigationItems.map(item => (

                            <ListItem
                                key={item.path}
                                disablePadding
                            >

                                <ListItemButton

                                    selected={
                                        location.pathname ===
                                        item.path
                                    }

                                    onClick={() =>
                                        HandleNavigate(
                                            item.path
                                        )
                                    }

                                    sx={{

                                        py: 1.5,

                                        "&.Mui-selected": {

                                            backgroundColor:
                                                "rgba(3,169,244,0.15)"
                                        },

                                        "&:hover": {

                                            backgroundColor:
                                                "rgba(255,255,255,0.05)"
                                        }

                                    }}
                                >

                                    <Box
                                        sx={{
                                            mr: 2,

                                            color:
                                                "#03A9F4"
                                        }}
                                    >

                                        {item.icon}

                                    </Box>


                                    <ListItemText

                                        primary={
                                            item.label
                                        }

                                    />

                                </ListItemButton>

                            </ListItem>

                        ))}

                    </List>


                    <Divider
                        sx={{
                            borderColor:
                                "rgba(255,255,255,0.1)"
                        }}
                    />


                    {/* MOBILE LOGOUT */}

                    <Box sx={{ p: 2 }}>

                        <Button

                            fullWidth

                            variant="outlined"

                            startIcon={<Logout />}

                            onClick={() => {

                                localStorage.removeItem(
                                    "token"
                                );

                                navigate("/login");

                            }}

                            sx={{
                                color: "#FFFFFF",

                                borderColor:
                                    "#03A9F4",

                                textTransform:
                                    "none"
                            }}
                        >

                            Logout

                        </Button>

                    </Box>

                </Box>

            </Drawer>

        </>

    );

}