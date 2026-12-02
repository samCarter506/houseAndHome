import { useState } from "react";

import {
    Button,
    Checkbox,
    FormControlLabel,
    Stack,
    TextField,
    Typography,
    Paper
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";

import { Register as registerUser } from "../Services/AccountApi";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: ""
    });

    const [agreed, setAgreed] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!agreed) {
            setError("Please agree to the Terms & Conditions.");
            return;
        }

        try {

            setLoading(true);

            // Don't send confirmPassword unless your API expects it.
            const user = {
                firstName: form.firstName,
                lastName: form.lastName,
                email: form.email,
                phoneNumber: form.phoneNumber,
                password: form.password,
                confirmPassword:form.confirmPassword
            };

            await registerUser(user);

            navigate("/login");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <AuthLayout
            title="Create Your Account"
            subtitle="Join House & Home and start designing your dream home."
        >

            <Paper
                elevation={0}
                sx={{
                    p: 5,
                    borderRadius: 4
                }}
            >

                <Stack
                    spacing={3}
                    component="form"
                    onSubmit={handleSubmit}
                >

                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row"
                        }}
                        spacing={2}
                    >

                        <TextField
                            fullWidth
                            label="First Name"
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                            required
                        />

                        <TextField
                            fullWidth
                            label="Last Name"
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                            required
                        />

                    </Stack>

                    <TextField
                        label="Email Address"
                        name="email"
                        type="email"
                        fullWidth
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        label="Phone Number"
                        name="phoneNumber"
                        fullWidth
                        value={form.phoneNumber}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Password"
                        type="password"
                        name="password"
                        fullWidth
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        label="Confirm Password"
                        type="password"
                        name="confirmPassword"
                        fullWidth
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                            />
                        }
                        label="I agree to the Terms & Conditions"
                    />

                    {error && (
                        <Typography
                            color="error"
                            align="center"
                        >
                            {error}
                        </Typography>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={loading}
                        sx={{
                            py: 1.5,
                            fontWeight: 600
                        }}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </Button>

                    <Typography align="center">

                        Already have an account?{" "}

                        <Link to="/login">
                            Login
                        </Link>

                    </Typography>

                </Stack>

            </Paper>

        </AuthLayout>

    );

}