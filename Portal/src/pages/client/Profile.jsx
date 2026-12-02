import { useEffect, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
    Grid,
    InputAdornment,
    IconButton,
    TextField,
    Typography
} from "@mui/material";
import {
    LockRounded,
    Visibility,
    VisibilityOff,
    PersonRounded,
    SaveRounded
} from "@mui/icons-material";
import { Me, ChangePassword } from "../../Services/AccountApi";
import "./Profile.css";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showPasswords, setShowPasswords] = useState(false);
    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    useEffect(() => {
        let active = true;

        const loadProfile = async () => {
            try {
                const response = await Me();
                if (active) setUser(response?.user || null);
            } catch (loadError) {
                if (active) {
                    setError(loadError?.response?.data?.message || "Unable to load your profile.");
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadProfile();
        return () => { active = false; };
    }, []);

    const handleChange = (event) => {
        setPasswords(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (passwords.newPassword.length < 8) {
            setError("Your new password must contain at least 8 characters.");
            return;
        }

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError("The new password and confirmation do not match.");
            return;
        }

        try {
            setSaving(true);
            const response = await ChangePassword(passwords);
            setSuccess(response?.message || "Your password has been updated.");
            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
        } catch (saveError) {
            setError(
                saveError?.response?.data?.message ||
                "Unable to update your password. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box className="hh-profile-loading">
                <CircularProgress />
                <Typography>Loading your profile...</Typography>
            </Box>
        );
    }

    return (
        <Box className="hh-profile-page">
            <Box className="hh-profile-heading">
                <Typography variant="h4">My Profile</Typography>
                <Typography>Manage your account information and security.</Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card className="hh-profile-card" elevation={0}>
                        <CardContent>
                            <Box className="hh-profile-avatar">
                                <PersonRounded />
                            </Box>
                            <Typography className="hh-profile-name">
                                {[user?.FirstName, user?.LastName].filter(Boolean).join(" ") || "Account holder"}
                            </Typography>
                            <Typography className="hh-profile-email">
                                {user?.Email || "Email not available"}
                            </Typography>
                            <Divider sx={{ my: 2 }} />
                            <Box className="hh-profile-detail">
                                <span>Username</span>
                                <strong>{user?.UserID || "—"}</strong>
                            </Box>
                            <Box className="hh-profile-detail">
                                <span>Phone number</span>
                                <strong>{user?.PhoneNumber || "Not provided"}</strong>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                    <Card className="hh-profile-card" elevation={0}>
                        <CardContent>
                            <Box className="hh-security-heading">
                                <Box className="hh-security-icon"><LockRounded /></Box>
                                <Box>
                                    <Typography variant="h6">Change Password</Typography>
                                    <Typography variant="body2">
                                        Confirm your current password before choosing a new one.
                                    </Typography>
                                </Box>
                            </Box>

                            <Divider sx={{ my: 2.5 }} />

                            <Box component="form" onSubmit={handleSubmit} className="hh-password-form">
                                {[
                                    { name: "currentPassword", label: "Current password" },
                                    { name: "newPassword", label: "New password" },
                                    { name: "confirmPassword", label: "Confirm new password" }
                                ].map(field => (
                                    <TextField
                                        key={field.name}
                                        fullWidth
                                        required
                                        type={showPasswords ? "text" : "password"}
                                        name={field.name}
                                        label={field.label}
                                        value={passwords[field.name]}
                                        onChange={handleChange}
                                        autoComplete={field.name === "currentPassword" ? "current-password" : "new-password"}
                                        inputProps={{ minLength: field.name === "currentPassword" ? undefined : 8 }}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        edge="end"
                                                        aria-label="Toggle password visibility"
                                                        onClick={() => setShowPasswords(value => !value)}
                                                    >
                                                        {showPasswords ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            )
                                        }}
                                    />
                                ))}

                                <Typography className="hh-password-hint">
                                    Use at least 8 characters for your new password.
                                </Typography>

                                <Button
                                    type="submit"
                                    variant="contained"
                                    startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <SaveRounded />}
                                    disabled={saving}
                                >
                                    {saving ? "Updating..." : "Update Password"}
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
