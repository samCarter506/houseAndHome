import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
    Box,
    Button,
    Container,
    Paper,
    Stack,
    Typography
} from "@mui/material";

import {
    ArrowBack,
    Payment,
    Replay
} from "@mui/icons-material";

import "./PaymentResult.css";

export default function PaymentCancelled() {
    const navigate = useNavigate();

    const [searchParams] =
        useSearchParams();

    const questionnaireId =
        searchParams.get(
            "questionnaireId"
        );

    const handleContinuePayment = () => {
        if (questionnaireId) {
            navigate(
                `/payment/${questionnaireId}`
            );
            return;
        }

        navigate("/questionnaire");
    };

    return (
        <Box className="payment-result-page">
            <Container maxWidth="sm">

                <Paper
                    elevation={0}
                    className="payment-result-card"
                >

                    <Box className="result-icon cancelled">
                        <Payment />
                    </Box>

                    <Typography
                        variant="h4"
                        className="result-title"
                    >
                        Payment Cancelled
                    </Typography>

                    <Typography
                        className="result-description"
                    >
                        Your payment was cancelled before
                        it was completed.
                    </Typography>

                    <Box className="result-info warning">
                        <Typography>
                            Your application has not been
                            submitted for payment confirmation.
                            You can return and try again when
                            you are ready.
                        </Typography>
                    </Box>

                    <Stack
                        spacing={1.5}
                        className="result-actions"
                    >

                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<Replay />}
                            onClick={
                                handleContinuePayment
                            }
                        >
                            Continue to Payment
                        </Button>

                        <Button
                            variant="text"
                            startIcon={<ArrowBack />}
                            onClick={() =>
                                navigate(
                                    "/questionnaire"
                                )
                            }
                        >
                            Back to Application
                        </Button>

                    </Stack>

                </Paper>

            </Container>
        </Box>
    );
}