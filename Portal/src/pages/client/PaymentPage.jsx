import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    Divider,
    Paper,
    Stack,
    Typography
} from "@mui/material";

import {
    ArrowBack,
    Lock,
    Payment,
    Security
} from "@mui/icons-material";

import {
    CreatePaymentCheckout,
    GetQuestionnairePayment,
    GetActivePaymentFees
} from "../../Services/paymentApi";

import "./PaymentPage.css";

export default function PaymentPage() {

    const { questionnaireId } = useParams();

    const navigate = useNavigate();


    // =========================================================
    // STATE
    // =========================================================

    const [payment, setPayment] =
        useState(null);

    const [fee, setFee] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [processing, setProcessing] =
        useState(false);

    const [error, setError] =
        useState("");


    // =========================================================
    // LOAD PAYMENT + ACTIVE FEE
    // =========================================================

    useEffect(() => {

        if (!questionnaireId) {
            setError(
                "Questionnaire ID is missing."
            );

            setLoading(false);

            return;
        }

        LoadPaymentInformation();

    }, [questionnaireId]);


    // =========================================================
    // LOAD PAYMENT INFORMATION
    // =========================================================

    const LoadPaymentInformation = async () => {

        try {

            setLoading(true);
            setError("");


            // -------------------------------------------------
            // LOAD EXISTING PAYMENT
            // -------------------------------------------------

            const paymentResponse =
                await GetQuestionnairePayment(
                    questionnaireId
                );


            if (
                paymentResponse?.hasPayment &&
                paymentResponse?.data
            ) {

                setPayment(
                    paymentResponse.data
                );
            }


            // -------------------------------------------------
            // LOAD ACTIVE PAYMENT FEE
            // -------------------------------------------------

            const feeResponse =
                await GetActivePaymentFees();


            console.log(
                "Active payment fee response:",
                feeResponse
            );


            /*
             * Depending on your controller response,
             * the active fee may be returned as:
             *
             * response.data
             * response.data[0]
             * response.fee
             *
             */

            let activeFee =
                feeResponse?.data ||
                feeResponse?.fee ||
                feeResponse;


            // If the API returns an array
            if (Array.isArray(activeFee)) {

                activeFee =
                    activeFee[0];
            }


            if (!activeFee) {

                throw new Error(
                    "No active application fee has been configured."
                );
            }


            console.log(
                "Active application fee:",
                activeFee
            );


            setFee(activeFee);

        }
        catch (error) {

            console.error(
                "Load payment information error:",
                error
            );


            setError(
                error?.response?.data?.message ||
                error?.message ||
                "Unable to load payment information."
            );

        }
        finally {

            setLoading(false);
        }
    };


    // =========================================================
    // CREATE STRIPE CHECKOUT
    // =========================================================

    const handlePayment = async () => {

        try {

            setProcessing(true);
            setError("");


            const response =
                await CreatePaymentCheckout(
                    questionnaireId
                );


            const checkoutUrl =
                response?.data?.checkoutUrl;


            if (!checkoutUrl) {

                throw new Error(
                    "Stripe checkout URL was not returned."
                );
            }


            window.location.href =
                checkoutUrl;

        }
        catch (error) {

            console.error(
                "Create checkout error:",
                error
            );


            setError(
                error?.response?.data?.message ||
                error?.message ||
                "Unable to start payment."
            );


            setProcessing(false);
        }
    };


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (

            <Box className="payment-page">

                <Container maxWidth="md">

                    <Paper
                        className="payment-loading"
                    >

                        <CircularProgress />

                        <Typography>
                            Loading payment information...
                        </Typography>

                    </Paper>

                </Container>

            </Box>
        );
    }


    // =========================================================
    // GET DISPLAY VALUES
    // =========================================================

    /*
     * If a Payment document already exists,
     * use its frozen amount.
     *
     * Otherwise use the current active fee
     * from FeeConfiguration.
     */

    const displayAmount =
        payment?.Amount ??
        fee?.Amount ??
        0;


    const displayCurrency =
        payment?.Currency ||
        fee?.Currency ||
        "ZAR";


    const displayFeeCode =
        payment?.FeeCode ||
        fee?.Code ||
        "";


    const displayFeeName =
        fee?.Name ||
        "House Plan Application Fee";


    // =========================================================
    // PAGE
    // =========================================================

    return (

        <Box className="payment-page">

            <Container
                maxWidth="md"
                className="payment-container"
            >

                {/* =================================================
                    HEADER
                ================================================= */}

                <Stack
                    spacing={1}
                    className="payment-header"
                >

                    <Typography
                        variant="overline"
                        className="payment-eyebrow"
                    >
                        HOUSE & HOME
                    </Typography>


                    <Typography
                        variant="h3"
                        className="payment-title"
                    >
                        Application Payment
                    </Typography>


                    <Typography
                        className="payment-subtitle"
                    >
                        Complete your application fee
                        payment to continue with the
                        application review process.
                    </Typography>

                </Stack>


                {/* =================================================
                    ERROR
                ================================================= */}

                {error && (

                    <Alert
                        severity="error"
                        className="payment-alert"
                    >
                        {error}
                    </Alert>

                )}


                {/* =================================================
                    PAYMENT CARD
                ================================================= */}

                <Paper
                    elevation={0}
                    className="payment-card"
                >

                    <Box className="payment-icon">

                        <Payment />

                    </Box>


                    <Typography
                        variant="h5"
                        className="payment-card-title"
                    >
                        {displayFeeName}
                    </Typography>


                    <Typography
                        className="payment-card-description"
                    >
                        Your application must be paid
                        before our administration team
                        can begin reviewing it.
                    </Typography>


                    <Divider
                        className="payment-divider"
                    />


                    {/* =================================================
                        PAYMENT DETAILS
                    ================================================= */}

                    <Box className="payment-details">

                        <Box className="payment-detail-row">

                            <Typography>
                                Application
                            </Typography>

                            <Typography
                                className="payment-value"
                            >
                                House Plan Application
                            </Typography>

                        </Box>


                        {/* FEE CODE */}

                        {displayFeeCode && (

                            <Box className="payment-detail-row">

                                <Typography>
                                    Fee Code
                                </Typography>

                                <Typography
                                    className="payment-value"
                                >
                                    {displayFeeCode}
                                </Typography>

                            </Box>

                        )}


                        {/* FEE VERSION */}

                        {(payment?.FeeVersion ||
                            fee?.Version) && (

                            <Box className="payment-detail-row">

                                <Typography>
                                    Fee Version
                                </Typography>

                                <Typography
                                    className="payment-value"
                                >
                                    {payment?.FeeVersion ||
                                        fee?.Version}
                                </Typography>

                            </Box>

                        )}


                        {/* AMOUNT */}

                        <Box
                            className="payment-detail-row total-row"
                        >

                            <Typography>
                                Amount
                            </Typography>

                            <Typography
                                className="payment-amount"
                            >
                                {displayCurrency}{" "}
                                {Number(
                                    displayAmount
                                ).toFixed(2)}
                            </Typography>

                        </Box>

                    </Box>


                    {/* =================================================
                        EXISTING PAYMENT STATUS
                    ================================================= */}

                    {payment?.Status && (

                        <Box className="payment-status">

                            <Typography variant="body2">
                                Current payment status:
                            </Typography>

                            <strong>
                                {payment.Status}
                            </strong>

                        </Box>

                    )}


                    {/* =================================================
                        PAY BUTTON
                    ================================================= */}

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        className="payment-button"
                        startIcon={<Lock />}
                        onClick={handlePayment}
                        disabled={
                            processing ||
                            payment?.Status ===
                            "SUCCEEDED"
                        }
                    >

                        {processing

                            ? "Redirecting to Stripe..."

                            : payment?.Status ===
                              "SUCCEEDED"

                            ? "Payment Completed"

                            : `Pay ${displayCurrency} ${Number(
                                  displayAmount
                              ).toFixed(2)}`}

                    </Button>


                    {/* =================================================
                        SECURITY
                    ================================================= */}

                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        justifyContent="center"
                        className="payment-security"
                    >

                        <Security fontSize="small" />

                        <Typography variant="body2">
                            Secure payment processed
                            by Stripe
                        </Typography>

                    </Stack>

                </Paper>


                {/* =================================================
                    BACK
                ================================================= */}

                <Button
                    variant="text"
                    startIcon={<ArrowBack />}
                    className="back-button"
                    onClick={() =>
                        navigate(
                            "/client/questionnaire"
                        )
                    }
                >
                    Back to Application
                </Button>

            </Container>

        </Box>
    );
}