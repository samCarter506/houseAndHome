import { useState } from "react";

import {
    Avatar,
    Box,
    Divider,
    IconButton,
    ListItemIcon,
    Menu,
    MenuItem,
    Typography
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import { useNavigate } from "react-router-dom";

export default function Usermenu({

    user,

    onLogout

}) {

    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);

    const handleOpen = (event) => {

        setAnchorEl(event.currentTarget);

    };

    const handleClose = () => {

        setAnchorEl(null);

    };

    const handleProfile = () => {

        handleClose();

        navigate("/admin/profile");

    };

    const handleSettings = () => {

        handleClose();

        navigate("/admin/settings");

    };

    
    const handleLogout = () => {

        // Remove authentication data
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Go to login and prevent going back
        navigate("/login", { replace: true });
    };

    return (

        <>

            <IconButton
                onClick={handleOpen}
                size="small"
            >

                <Avatar
                    sx={{
                        bgcolor: "primary.main",
                        width: 42,
                        height: 42
                    }}
                >

                    {user?.FullName
                        ?.charAt(0)
                        ?.toUpperCase() || "A"}

                </Avatar>

            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        width: 260,
                        mt: 1.5,
                        borderRadius: 3,
                        boxShadow: "0 12px 35px rgba(0,0,0,.15)"
                    }
                }}
            >

                <Box
                    sx={{
                        px: 2,
                        py: 2
                    }}
                >

                    <Typography
                        fontWeight={700}
                    >

                        {user?.FullName || "Administrator"}

                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >

                        {user?.Email}

                    </Typography>

                </Box>

                <Divider />

                <MenuItem onClick={handleSettings}>

                    <ListItemIcon>

                        <SettingsRoundedIcon />

                    </ListItemIcon>

                    Settings

                </MenuItem>

                <Divider />

                <MenuItem
                    onClick={handleLogout}
                    sx={{
                        color: "error.main"
                    }}
                >

                    <ListItemIcon>

                        <LogoutRoundedIcon color="error" />

                    </ListItemIcon>

                    Logout

                </MenuItem>

            </Menu>

        </>

    );

}