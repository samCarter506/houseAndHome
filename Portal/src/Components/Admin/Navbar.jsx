import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    IconButton,
    Badge,
    FormControl,
    Select,
    MenuItem,
    Button
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";

import NotificationsIcon from "@mui/icons-material/Notifications";
import LogoutIcon from "@mui/icons-material/Logout";

import Usermenu from "./Usermanu";

export default function Navbar({ drawerWidth }) {

    const navigate = useNavigate();
    const location = useLocation();

    const currentPortal = location.pathname.startsWith("/admin")
        ? "admin"
        : "client";

    const handlePortalChange = (event) => {

        const portal = event.target.value;

        if (portal === "admin") {
            navigate("/admin/dashboard");
        } else {
            navigate("/client/");
        }
    };

    const handleLogout = () => {

        // Remove authentication data
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Go to login and prevent going back
        navigate("/login", { replace: true });
    };

    // Safely get logged-in user
    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("user"));
    } catch (error) {
        user = null;
    }

    return (

        <AppBar
            elevation={1}
            sx={{
                width: `calc(100% - ${drawerWidth}px)`,
                ml: `${drawerWidth}px`,
                bgcolor: "#fff",
                color: "#37474F"
            }}
        >

            <Toolbar>

                {/* Portal Title */}

                <Typography
                    variant="h6"
                    sx={{
                        flexGrow: 1,
                        fontWeight: 600
                    }}
                >
                    {currentPortal === "admin"
                        ? "Admin Portal"
                        : "Client Portal"}
                </Typography>


                {/* Portal Switch */}

                <FormControl
                    size="small"
                    sx={{
                        minWidth: 180,
                        mr: 3
                    }}
                >

                    <Select
                        value={currentPortal}
                        onChange={handlePortalChange}
                    >

                        <MenuItem value="admin">
                            🛠 Admin Portal
                        </MenuItem>

                        <MenuItem value="client">
                            🏠 Client Portal
                        </MenuItem>

                    </Select>

                </FormControl>


                {/* Notifications */}

                <IconButton>

                    <Badge
                        badgeContent={4}
                        color="error"
                    >

                        <NotificationsIcon />

                    </Badge>

                </IconButton>


                {/* User Menu */}

                <Box sx={{ ml: 2 }}>

                    <Usermenu
                        user={{
                            FullName: user?.UserID || user?.FullName || "",
                            Email: user?.Email || ""
                        }}
                    />

                </Box>


                

            </Toolbar>

        </AppBar>
    );
}
