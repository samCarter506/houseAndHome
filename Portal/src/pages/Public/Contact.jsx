import React, { useState } from "react";

import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Grid,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import {
    LocationOn,
    Phone,
    Email,
    AccessTime,
    ArrowForward,
} from "@mui/icons-material";

import { NewMessage } from "../../Services/AccountApi";

import "./Contact.css";


const contactInfo = [
    {
        icon: <LocationOn />,
        title: "Visit Us",
        value: "Kroonstad, Free State, South Africa"
    },
    {
        icon: <Phone />,
        title: "Call Us",
        value: "+27 11 123 4567"
    },
    {
        icon: <Email />,
        title: "Email Us",
        value: "info@houseandhome.co.za"
    },
    {
        icon: <AccessTime />,
        title: "Office Hours",
        value: "Monday - Friday | 08:00 - 17:00"
    }
];


export default function Contact() {

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        subject: "",
        message: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));

        // Clear messages while user is typing
        if (error) {
            setError("");
        }

        if (success) {
            setSuccess("");
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // Basic validation
        if (
            !form.fullName.trim() ||
            !form.email.trim() ||
            !form.subject.trim() ||
            !form.message.trim()
        ) {
            setError("Please complete all fields before sending your message.");
            return;
        }

        setLoading(true);

        try {

            const mail = {
                fullName: form.fullName.trim(),
                email: form.email.trim(),
                subject: form.subject.trim(),
                message: form.message.trim()
            };

            await NewMessage(mail);

            setSuccess(
                "Your message has been sent successfully. We'll get back to you soon!"
            );

            setForm({
                fullName: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Message failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };


    return (
        <Box className="contact-page">

            {/* =================================
                HERO
            ================================= */}

            <Box className="contact-hero">

                <Container
                    maxWidth="lg"
                    className="contact-hero-container"
                >

                    <Box className="contact-hero-content">

                        <Typography
                            component="p"
                            className="contact-eyebrow"
                        >
                            GET IN TOUCH
                        </Typography>

                        <Typography
                            component="h1"
                            className="contact-hero-title"
                        >
                            Let's Build Your
                            <Box
                                component="span"
                                className="contact-title-highlight"
                            >
                                Dream Home Together
                            </Box>
                        </Typography>

                        <Typography className="contact-hero-description">
                            Have questions about our AI-powered home design
                            platform? Our team is ready to help you turn your
                            ideas into a home you'll love.
                        </Typography>

                    </Box>

                </Container>

            </Box>


            {/* =================================
                CONTACT CONTENT
            ================================= */}

            <Box className="contact-section">

                <Container maxWidth="xl">

                    <Grid
                        container
                        spacing={{ xs: 4, md: 6 }}
                        alignItems="stretch"
                    >

                        {/* =========================
                            CONTACT INFORMATION
                        ========================== */}

                        <Grid
                            size={{ xs: 12, md: 5 }}
                        >

                            <Box className="contact-info-wrapper">

                                <Typography
                                    component="h2"
                                    className="contact-section-title"
                                >
                                    We'd Love To Hear From You
                                </Typography>

                                <Typography className="contact-section-description">
                                    Whether you need help designing your dream
                                    home, have a question about our AI
                                    recommendations, or simply want to learn
                                    more, our team is here to assist.
                                </Typography>


                                <Stack
                                    spacing={2.5}
                                    className="contact-info-list"
                                >

                                    {contactInfo.map((item) => (
                                        <Card
                                            key={item.title}
                                            className="contact-info-card"
                                        >

                                            <CardContent className="contact-info-card-content">

                                                <Box className="contact-info-icon">
                                                    {item.icon}
                                                </Box>

                                                <Box className="contact-info-text">

                                                    <Typography
                                                        component="h3"
                                                        className="contact-info-title"
                                                    >
                                                        {item.title}
                                                    </Typography>

                                                    <Typography className="contact-info-value">
                                                        {item.value}
                                                    </Typography>

                                                </Box>

                                            </CardContent>

                                        </Card>
                                    ))}

                                </Stack>


                                {/* Trust Message */}

                                <Box className="contact-trust-box">

                                    

                                    <Box>

                                        <Typography className="trust-title">
                                            We're here to help
                                        </Typography>

                                        <Typography className="trust-description">
                                            Send us a message and our team will
                                            respond as soon as possible.
                                        </Typography>

                                    </Box>

                                </Box>

                            </Box>

                        </Grid>


                        {/* =========================
                            CONTACT FORM
                        ========================== */}

                        <Grid
                            size={{ xs: 12, md: 7 }}
                        >

                            <Card className="contact-form-card">

                                <CardContent className="contact-form-content">

                                    <Box className="form-header">

                                        <Typography
                                            component="h2"
                                            className="form-title"
                                        >
                                            Send Us a Message
                                        </Typography>

                                        <Typography className="form-description">
                                            Tell us how we can help you with your
                                            dream home journey.
                                        </Typography>

                                    </Box>


                                    <Box
                                        component="form"
                                        onSubmit={handleSubmit}
                                        noValidate
                                    >

                                        <Stack spacing={2.5}>

                                            {/* Name */}

                                            <TextField
                                                fullWidth
                                                label="Full Name"
                                                name="fullName"
                                                value={form.fullName}
                                                onChange={handleChange}
                                                required
                                                className="contact-input"
                                                autoComplete="name"
                                            />


                                            {/* Email */}

                                            <TextField
                                                fullWidth
                                                label="Email Address"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                required
                                                className="contact-input"
                                                autoComplete="email"
                                            />


                                            {/* Subject */}

                                            <TextField
                                                fullWidth
                                                label="Subject"
                                                name="subject"
                                                value={form.subject}
                                                onChange={handleChange}
                                                required
                                                className="contact-input"
                                            />


                                            {/* Message */}

                                            <TextField
                                                fullWidth
                                                multiline
                                                minRows={6}
                                                label="Message"
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                required
                                                className="contact-input"
                                                placeholder="Tell us what you'd like help with..."
                                            />


                                            {/* Error */}

                                            {error && (
                                                <Box className="form-message form-error">
                                                    {error}
                                                </Box>
                                            )}


                                            {/* Success */}

                                            {success && (
                                                <Box className="form-message form-success">
                                                    <CheckCircleOutline />
                                                    {success}
                                                </Box>
                                            )}


                                            {/* Submit */}

                                            <Button
                                                type="submit"
                                                variant="contained"
                                                size="large"
                                                fullWidth
                                                disabled={loading}
                                                endIcon={
                                                    !loading && <ArrowForward />
                                                }
                                                className="send-message-button"
                                            >
                                                {loading
                                                    ? "Sending Message..."
                                                    : "Send Message"}
                                            </Button>

                                        </Stack>

                                    </Box>

                                </CardContent>

                            </Card>

                        </Grid>

                    </Grid>

                </Container>

            </Box>

        </Box>
    );
}

