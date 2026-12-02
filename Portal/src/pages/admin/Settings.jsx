import { useState } from "react";

import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Divider,
    Grid,
    IconButton,
    InputAdornment,
    Snackbar,
    Stack,
    Switch,
    TextField,
    Typography,
    Alert
} from "@mui/material";

import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import "./Settings.css";

export default function Settings() {

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [notifications, setNotifications] = useState(true);
    const [aiNotifications, setAiNotifications] = useState(true);
    const [maintenanceMode, setMaintenanceMode] = useState(false);

    const [snackbar, setSnackbar] = useState(false);

    const handleSave = () => {
        setSnackbar(true);
    };

    const passwordVisibility = (
        visible,
        setVisible
    ) => ({
        endAdornment: (
            <InputAdornment position="end">
                <IconButton
                    onClick={() => setVisible(!visible)}
                    edge="end"
                >
                    {visible
                        ? <VisibilityOffRoundedIcon />
                        : <VisibilityRoundedIcon />
                    }
                </IconButton>
            </InputAdornment>
        )
    });

    return (

        <Box className="settings-page">

            {/* =====================================
                PAGE HEADER
            ===================================== */}

            <Box className="settings-header">

                <Box>

                    <Typography
                        variant="h4"
                        className="settings-title"
                    >
                        Settings
                    </Typography>

                    <Typography className="settings-subtitle">
                        Manage your application preferences,
                        company information and administrator account.
                    </Typography>

                </Box>

                <Box className="settings-status">

                    <span className="status-dot" />

                    <Typography>
                        System Online
                    </Typography>

                </Box>

            </Box>


            {/* =====================================
                SETTINGS GRID
            ===================================== */}

            <Grid
                container
                spacing={3}
            >

                {/* =================================
                    COMPANY INFORMATION
                ================================= */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 6
                    }}
                >

                    <Card className="settings-card">

                        <CardContent>

                            <Box className="card-header">

                                <Box className="card-icon">
                                    <BusinessRoundedIcon />
                                </Box>

                                <Box>

                                    <Typography className="card-title">
                                        Company Information
                                    </Typography>

                                    <Typography className="card-description">
                                        Update your company's public information.
                                    </Typography>

                                </Box>

                            </Box>

                            <Divider className="card-divider" />

                            <Stack spacing={2.5}>

                                <TextField
                                    fullWidth
                                    label="Company Name"
                                    defaultValue="House & Home"
                                />

                                <TextField
                                    fullWidth
                                    type="email"
                                    label="Email Address"
                                    defaultValue="info@houseandhome.co.za"
                                />

                                <TextField
                                    fullWidth
                                    label="Phone Number"
                                    defaultValue="+27 11 123 4567"
                                />

                                <TextField
                                    fullWidth
                                    label="Address"
                                    defaultValue="Johannesburg, South Africa"
                                />

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>


                {/* =================================
                    ADMINISTRATOR PROFILE
                ================================= */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 6
                    }}
                >

                    <Card className="settings-card">

                        <CardContent>

                            <Box className="card-header">

                                <Box className="card-icon">
                                    <PersonRoundedIcon />
                                </Box>

                                <Box>

                                    <Typography className="card-title">
                                        Administrator Profile
                                    </Typography>

                                    <Typography className="card-description">
                                        Manage your administrator account.
                                    </Typography>

                                </Box>

                            </Box>

                            <Divider className="card-divider" />

                            <Stack spacing={2.5}>

                                <Box className="profile-section">

                                    <Box className="avatar-wrapper">

                                        <Avatar className="profile-avatar">
                                            A
                                        </Avatar>

                                        <IconButton
                                            className="avatar-camera"
                                            size="small"
                                        >
                                            <PhotoCameraRoundedIcon />
                                        </IconButton>

                                    </Box>

                                    <Box>

                                        <Typography
                                            className="profile-name"
                                        >
                                            Administrator
                                        </Typography>

                                        <Typography
                                            className="profile-role"
                                        >
                                            System Administrator
                                        </Typography>

                                    </Box>

                                </Box>

                                <Button
                                    variant="outlined"
                                    startIcon={<PhotoCameraRoundedIcon />}
                                    className="profile-button"
                                >
                                    Change Profile Picture
                                </Button>

                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    defaultValue="Administrator"
                                />

                                <TextField
                                    fullWidth
                                    type="email"
                                    label="Email Address"
                                    defaultValue="admin@houseandhome.co.za"
                                />

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>


                {/* =================================
                    SECURITY
                ================================= */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 6
                    }}
                >

                    <Card className="settings-card">

                        <CardContent>

                            <Box className="card-header">

                                <Box className="card-icon">
                                    <SecurityRoundedIcon />
                                </Box>

                                <Box>

                                    <Typography className="card-title">
                                        Security
                                    </Typography>

                                    <Typography className="card-description">
                                        Keep your administrator account secure.
                                    </Typography>

                                </Box>

                            </Box>

                            <Divider className="card-divider" />

                            <Stack spacing={2.5}>

                                <TextField
                                    fullWidth
                                    type={
                                        showCurrentPassword
                                            ? "text"
                                            : "password"
                                    }
                                    label="Current Password"
                                    InputProps={passwordVisibility(
                                        showCurrentPassword,
                                        setShowCurrentPassword
                                    )}
                                />

                                <TextField
                                    fullWidth
                                    type={
                                        showNewPassword
                                            ? "text"
                                            : "password"
                                    }
                                    label="New Password"
                                    InputProps={passwordVisibility(
                                        showNewPassword,
                                        setShowNewPassword
                                    )}
                                />

                                <TextField
                                    fullWidth
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    label="Confirm Password"
                                    InputProps={passwordVisibility(
                                        showConfirmPassword,
                                        setShowConfirmPassword
                                    )}
                                />

                                <Typography className="password-hint">
                                    Use at least 8 characters with a mixture
                                    of uppercase, lowercase, numbers and symbols.
                                </Typography>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>


                {/* =================================
                    PREFERENCES
                ================================= */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 6
                    }}
                >

                    <Card className="settings-card">

                        <CardContent>

                            <Box className="card-header">

                                <Box className="card-icon">
                                    <NotificationsRoundedIcon />
                                </Box>

                                <Box>

                                    <Typography className="card-title">
                                        Preferences
                                    </Typography>

                                    <Typography className="card-description">
                                        Control notifications and system behaviour.
                                    </Typography>

                                </Box>

                            </Box>

                            <Divider className="card-divider" />

                            <Stack>

                                {/* Email Notifications */}

                                <Box className="preference-item">

                                    <Box className="preference-content">

                                        <Box className="preference-icon">
                                            <NotificationsRoundedIcon />
                                        </Box>

                                        <Box>

                                            <Typography className="preference-title">
                                                Email Notifications
                                            </Typography>

                                            <Typography className="preference-description">
                                                Receive important updates and
                                                account notifications.
                                            </Typography>

                                        </Box>

                                    </Box>

                                    <Switch
                                        checked={notifications}
                                        onChange={(e) =>
                                            setNotifications(e.target.checked)
                                        }
                                    />

                                </Box>

                                <Divider />


                                {/* AI Notifications */}

                                <Box className="preference-item">

                                    <Box className="preference-content">

                                        <Box className="preference-icon">
                                            <AutoAwesomeRoundedIcon />
                                        </Box>

                                        <Box>

                                            <Typography className="preference-title">
                                                AI Recommendation Notifications
                                            </Typography>

                                            <Typography className="preference-description">
                                                Receive updates about AI-generated
                                                house recommendations.
                                            </Typography>

                                        </Box>

                                    </Box>

                                    <Switch
                                        checked={aiNotifications}
                                        onChange={(e) =>
                                            setAiNotifications(e.target.checked)
                                        }
                                    />

                                </Box>

                                <Divider />


                                {/* Maintenance */}

                                <Box className="preference-item">

                                    <Box className="preference-content">

                                        <Box className="preference-icon warning">
                                            <BuildRoundedIcon />
                                        </Box>

                                        <Box>

                                            <Typography className="preference-title">
                                                Maintenance Mode
                                            </Typography>

                                            <Typography className="preference-description">
                                                Temporarily disable public access
                                                to the application.
                                            </Typography>

                                        </Box>

                                    </Box>

                                    <Switch
                                        checked={maintenanceMode}
                                        onChange={(e) =>
                                            setMaintenanceMode(e.target.checked)
                                        }
                                    />

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>


                {/* =================================
                    DANGER ZONE
                ================================= */}

                <Grid size={{ xs: 12 }}>

                    <Card className="danger-card">

                        <CardContent>

                            <Box className="danger-content">

                                <Box>

                                    <Typography className="danger-title">
                                        Delete Account
                                    </Typography>

                                    <Typography className="danger-description">
                                        Permanently delete this administrator
                                        account and associated data.
                                    </Typography>

                                </Box>

                                <Button
                                    color="error"
                                    variant="outlined"
                                    startIcon={<DeleteOutlineRoundedIcon />}
                                >
                                    Delete Account
                                </Button>

                            </Box>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>


            {/* =====================================
                SAVE BUTTON
            ===================================== */}

            <Box className="settings-actions">

                <Typography className="save-hint">
                    Changes are saved when you click Save Changes.
                </Typography>

                <Button
                    variant="contained"
                    size="large"
                    startIcon={<SaveRoundedIcon />}
                    onClick={handleSave}
                    className="save-button"
                >
                    Save Changes
                </Button>

            </Box>


            {/* =====================================
                SUCCESS MESSAGE
            ===================================== */}

            <Snackbar
                open={snackbar}
                autoHideDuration={3500}
                onClose={() => setSnackbar(false)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setSnackbar(false)}
                >
                    Settings saved successfully.
                </Alert>

            </Snackbar>

        </Box>
    );
}