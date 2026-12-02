import { useState } from "react";

import {
    Alert,
    Button,
    Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import { useSearchParams, useNavigate, Link } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import * as AuthApi from "../Services/AccountApi";

export default function ResetPassword() {

    const [params] = useSearchParams();

    const navigate = useNavigate();

    const token = params.get("token");

    const [form, setForm] = useState({

        password: "",

        confirmPassword: ""

    });

    const [message, setMessage] = useState("");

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

        try {

            await AuthApi.ResetPassword({

                token,

                password: form.password,

                confirmPassword: form.confirmPassword

            });

            setMessage("Your password has been reset successfully.");

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        }
        catch (err) {

            setError(

                err.response?.data?.message ||

                "Unable to reset password."

            );

        }

    };

    return (

        <AuthLayout

            title="Reset Password"

            subtitle="Create a new secure password for your account."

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

                        label="New Password"

                        type="password"

                        name="password"

                        fullWidth

                        value={form.password}

                        onChange={handleChange}

                    />

                    <TextField

                        label="Confirm Password"

                        type="password"

                        name="confirmPassword"

                        fullWidth

                        value={form.confirmPassword}

                        onChange={handleChange}

                    />

                    <Button

                        type="submit"

                        variant="contained"

                        size="large"

                        sx={{

                            py: 1.5,

                            fontWeight: 600

                        }}

                    >

                        Reset Password

                    </Button>

                    <Typography align="center">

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
