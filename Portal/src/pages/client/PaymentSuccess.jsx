import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    CircularProgress,
    Container,
    Paper,
    Stack,
    Typography,
    Alert
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

import api from "../../Services/Api";

export default function PaymentSuccess() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [payment, setPayment] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        const sessionId =
            searchParams.get("session_id");

        if (!sessionId) {

            setError(
                "Payment session ID is missing."
            );

            setLoading(false);

            return;
        }

        let attempts = 0;

        const maxAttempts = 10;

        const LoadPayment = async () => {

            try {

                const response =
                    await api.get(
                        `/payment/session/${sessionId}`
                    );

                console.log(
                    "Payment response:",
                    response.data
                );

                if (
                    !response.data?.success
                ) {

                    setError(
                        response.data?.message ||
                        "Unable to retrieve payment."
                    );

                    setLoading(false);

                    return;
                }

                const paymentData =
                    response.data.data;

                setPayment(paymentData);

                /*
                 * Stripe may have completed the payment
                 * before our webhook updates MongoDB.
                 *
                 * Give the webhook a few seconds to
                 * update the payment status.
                 */

                if (
                    paymentData?.Status ===
                    "SUCCEEDED"
                ) {

                    setLoading(false);

                    return;
                }

                if (
                    paymentData?.Status ===
                    "FAILED"
                ) {

                    setError(
                        paymentData.FailureReason ||
                        "Your payment failed."
                    );

                    setLoading(false);

                    return;
                }

                attempts++;

                if (
                    attempts <
                    maxAttempts
                ) {

                    setTimeout(
                        LoadPayment,
                        2000
                    );

                    return;
                }

                /*
                 * Payment was created but the webhook
                 * has not confirmed it yet.
                 */

                setLoading(false);

            } catch (error) {

                console.error(
                    "Load payment error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to verify your payment."
                );

                setLoading(false);
            }
        };

        LoadPayment();

    }, [searchParams]);


    // =====================================================
    // LOADING / VERIFYING
    // =====================================================

    if (loading) {

        return (

            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor:
                        "var(--house-background, #f6f9fc)"
                }}
            >

                <Stack
                    spacing={2}
                    alignItems="center"
                >

                    <CircularProgress />

                    <Typography>
                        Verifying your payment...
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Please wait while we confirm
                        your payment.
                    </Typography>

                </Stack>

            </Box>

        );
    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error) {

        return (

            <Container
                maxWidth="sm"
                sx={{
                    py: 10
                }}
            >

                <Paper
                    elevation={3}
                    sx={{
                        p: 5,
                        textAlign: "center",
                        borderRadius: 3
                    }}
                >

                    <Typography
                        variant="h5"
                        fontWeight={700}
                        gutterBottom
                    >
                        Payment Verification
                    </Typography>

                    <Alert
                        severity="error"
                        sx={{
                            mb: 3,
                            textAlign: "left"
                        }}
                    >
                        {error}
                    </Alert>

                    <Button
                        variant="contained"
                        onClick={() =>
                            navigate(
                                "/client/dashboard"
                            )
                        }
                    >
                        Go to Dashboard
                    </Button>

                </Paper>

            </Container>

        );
    }


    // =====================================================
    // PAYMENT
    // =====================================================

    const paymentSucceeded =
        payment?.Status === "SUCCEEDED";


    return (

        <Container
            maxWidth="sm"
            sx={{
                py: 10
            }}
        >

            <Paper
                elevation={4}
                sx={{
                    p: 5,
                    textAlign: "center",
                    borderRadius: 4
                }}
            >

                {paymentSucceeded ? (

                    <CheckCircleIcon
                        sx={{
                            fontSize: 80,
                            color: "success.main",
                            mb: 2
                        }}
                    />

                ) : (

                    <HourglassEmptyIcon
                        sx={{
                            fontSize: 80,
                            color: "warning.main",
                            mb: 2
                        }}
                    />

                )}


                <Typography
                    variant="h4"
                    fontWeight={800}
                    gutterBottom
                >

                    {paymentSucceeded
                        ? "Payment Successful"
                        : "Payment Processing"}

                </Typography>


                <Typography
                    color="text.secondary"
                    sx={{
                        mb: 4
                    }}
                >

                    {paymentSucceeded

                        ? "Your application fee has been successfully received."

                        : "Your payment was received by Stripe and is still being confirmed. Please check again shortly."}

                </Typography>


                {payment && (

                    <Stack
                        spacing={1.5}
                        sx={{
                            mb: 4,
                            textAlign: "left"
                        }}
                    >

                        <Typography>
                            <strong>
                                Payment ID:
                            </strong>{" "}
                            {payment.PaymentID}
                        </Typography>


                        <Typography>
                            <strong>
                                Amount:
                            </strong>{" "}
                            {payment.Currency}{" "}
                            {Number(
                                payment.Amount
                            ).toFixed(2)}
                        </Typography>


                        <Typography>
                            <strong>
                                Status:
                            </strong>{" "}
                            {payment.Status}
                        </Typography>

                    </Stack>

                )}


                <Button
                    variant="contained"
                    size="large"
                    onClick={() =>
                        navigate(
                            "/client/dashboard"
                        )
                    }
                >
                    Continue to Dashboard
                </Button>

            </Paper>

        </Container>

    );
}
