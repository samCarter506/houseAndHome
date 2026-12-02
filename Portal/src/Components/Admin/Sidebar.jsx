import {
    Box,
    Divider,
    Drawer,
    List,
    Toolbar,
    Typography
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import HouseRoundedIcon from "@mui/icons-material/HouseRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import NavItem from "./Navitems";

export default function Sidebar({
    drawerWidth,
    isAdmin
}) {

    const navigate = useNavigate();

   

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,

                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    height: "100vh",
                    bgcolor: "#10233C",
                    color: "#fff",
                    borderRight: "none",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden"
                }
            }}
        >

            {/* Header */}

            <Toolbar
                sx={{
                    minHeight: 80
                }}
            >

                <HomeWorkRoundedIcon
                    sx={{
                        color: "#29B6F6",
                        mr: 1,
                        fontSize: 34
                    }}
                />

                <Box>

                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        House & Home
                    </Typography>

                    <Typography
                        variant="caption"
                        color="rgba(255,255,255,.65)"
                    >
                        {isAdmin
                            ? "Admin Portal"
                            : "Client Portal"}
                    </Typography>

                </Box>

            </Toolbar>


            <Divider
                sx={{
                    borderColor: "rgba(255,255,255,.08)"
                }}
            />


            {/* Navigation */}

            <Box
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    py: 2
                }}
            >

                {/* MAIN */}

                <Typography
                    sx={{
                        px: 3,
                        mb: 1,
                        color: "#90A4AE",
                        fontWeight: 700,
                        fontSize: 12,
                        letterSpacing: 1
                    }}
                >
                    MAIN
                </Typography>


                <List disablePadding>

                    {isAdmin ? (

                        <>

                            <NavItem
                                icon={<DashboardRoundedIcon />}
                                title="Dashboard"
                                to="/admin/dashboard"
                            />

                            <NavItem
                                icon={<HouseRoundedIcon />}
                                title="House Plans"
                                to="/admin/houseplans"
                            />

                            <NavItem
                                icon={<DescriptionRoundedIcon />}
                                title="Applications"
                                to="/admin/applications"
                            />

                        </>

                    ) : (

                        <>

                            <NavItem
                                icon={<DashboardRoundedIcon />}
                                title="Dashboard"
                                to="/client/dashboard"
                            />

                            <NavItem
                                icon={<AssignmentRoundedIcon />}
                                title="Questionnaire"
                                to="/client/questionnaire"
                            />

                            <NavItem
                                icon={<DescriptionRoundedIcon />}
                                title="House Plan"
                                to="/client/house-plan"
                            />

                        </>

                    )}

                </List>


                {/* MANAGEMENT */}

                {isAdmin && (

                    <>
                        <Typography
                            sx={{
                                px: 3,
                                mt: 3,
                                mb: 1,
                                color: "#90A4AE",
                                fontWeight: 700,
                                fontSize: 12,
                                letterSpacing: 1
                            }}
                        >
                            MANAGEMENT
                        </Typography>

                        <List disablePadding>

                            <NavItem
                                icon={<PeopleAltRoundedIcon />}
                                title="Users"
                                to="/admin/users"
                            />

                            <NavItem
                                icon={<PaymentsRoundedIcon />}
                                title="Payments"
                                to="/admin/payments"
                            />

                            <NavItem
                                icon={<AssignmentRoundedIcon />}
                                title="Questionnaires"
                                to="/admin/questionnaires"
                            />
                            <NavItem
                                icon={<DescriptionRoundedIcon />}
                                title="Fees Management"
                                to="/admin/fees"
                            />

                            <NavItem
                                icon={<PersonOutlineRoundedIcon />}
                                title="My Profile"
                                to="/admin/profile"
                            />

                        </List>
                    </>

                )}


                {/* REPORTING */}

                {isAdmin && (

                    <>
                        <Typography
                            sx={{
                                px: 3,
                                mt: 3,
                                mb: 1,
                                color: "#90A4AE",
                                fontWeight: 700,
                                fontSize: 12,
                                letterSpacing: 1
                            }}
                        >
                            REPORTING
                        </Typography>

                        <List disablePadding>

                            <NavItem
                                icon={<AnalyticsRoundedIcon />}
                                title="Reports"
                                to="/admin/reports"
                            />

                        </List>
                    </>

                )}

            </Box>


            {/* Logout */}

            <Divider
                sx={{
                    borderColor: "rgba(255,255,255,.08)"
                }}
            />

        </Drawer>
    );
}
