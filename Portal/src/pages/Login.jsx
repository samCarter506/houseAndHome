import { useState } from "react";

import {
    Button,
    Checkbox,
    CircularProgress,
    FormControlLabel,
    Stack,
    TextField,
    Typography,
    Paper,
    Alert
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";

import * as AccountApi from "../Services/AccountApi";

export default function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        userId: "",
        password: ""

    });


    const [error, setError] = useState("");

    const handleChange = (e) => {

        setForm(prev => ({

            ...prev,

            [e.target.name]: e.target.value

        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            const result =
                await AccountApi.Login(form);

            if (!result.success) {

                setError(result.message);

               navigate("/login");

            }

            localStorage.setItem(
                "token",
                result.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(result.user)
            );

            const roles =
                result.user.UserGroup.map(
                    role => role.Role
                );

            if (roles.includes("Admin")) {

                navigate("/admin/dashboard");

            }
            else {

                navigate("/client");

            }

        }
        catch (err) {

            setError(

                err.response?.data?.message ||

                "Unable to login."

            );

        }
        

    };

    return (

        <AuthLayout

            title="Welcome Back"

            subtitle="Sign in to continue."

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

                    <Typography
                        variant="h4"
                        fontWeight={700}
                        textAlign="center"
                    >
                        Login
                    </Typography>

                    <Typography
                        color="text.secondary"
                        textAlign="center"
                    >
                        Login to continue to House & Home
                    </Typography>

                    {error && (

                        <Alert severity="error">

                            {error}

                        </Alert>

                    )}

                    <TextField

                        label="User ID"

                        name="userId"

                        value={form.userId}

                        onChange={handleChange}

                        required

                        fullWidth

                    />

                    <TextField

                        label="Password"

                        name="password"

                        type="password"

                        value={form.password}

                        onChange={handleChange}

                        required

                        fullWidth

                    />

                    <FormControlLabel

                        control={<Checkbox />}

                        label="Remember Me"

                    />

                    <Button

                        type="submit"

                        variant="contained"

                        size="large"

                       

                    >

                       

                           
                            Login

                        

                    </Button>

                    <Typography align="center">

                        <Link to="/forgot-password">

                            Forgot Password?

                        </Link>

                    </Typography>

                    <Typography align="center">

                        Don't have an account?{" "}

                        <Link to="/register">

                            Register

                        </Link>

                    </Typography>

                </Stack>

            </Paper>

        </AuthLayout>

    );

}