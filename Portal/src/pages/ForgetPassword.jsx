
import { useState } from "react";

import {
    Alert,
    Button,
    Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import { Link } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import * as AuthApi from "../Services/AccountApi";

export default function ForgotPassword() {

    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {

            const response = await AuthApi.ForgotPassword(email);

            setMessage(

                response.message ||

                "If an account exists for this email, a password reset link has been sent."

            );

        }
        catch (err) {

            setError(

                err.response?.data?.message ||

                "Unable to process your request."

            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <AuthLayout

            title="Forgot Password"

            subtitle="Enter your email address and we'll send you a password reset link."

        >

            <Paper
                elevation={0}
                sx={{
                    p: 5,
                    borderRadius: 4
                }}
            >

                <Stack
                    component="form"
                    spacing={3}
                    onSubmit={handleSubmit}
                >

                    {message && (

                        <Alert severity="success">

                            {message}

                        </Alert>

                    )}

                    {error && (

                        <Alert severity="error">

                            {error}

                        </Alert>

                    )}

                    <TextField
                        fullWidth
                        type="email"
                        label="Email Address"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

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

                        {loading
                            ? "Sending..."
                            : "Send Reset Link"}

                    </Button>

                    <Typography
                        align="center"
                    >

                        Remember your password?{" "}

                        <Link to="/login">

                            Login

                        </Link>

                    </Typography>

                </Stack>

            </Paper>

        </AuthLayout>

    );

}