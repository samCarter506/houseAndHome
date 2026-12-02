const crypto = require("crypto");

const stripe = require("../config/Stripe");
const env = require('../config/envFile')
const Payment = require("../db_schema/Payment");
const PaymentFee = require("../db_schema/FeeConfiguration");
const Questionnaire = require("../db_schema/application");


// ======================================================
// GENERATE PAYMENT ID
// ======================================================

const generatePaymentId = () => {

    const timestamp =
        Date.now().toString(36).toUpperCase();

    const random =
        crypto.randomBytes(4)
            .toString("hex")
            .toUpperCase();

    return `PAY-${timestamp}-${random}`;
};


// ======================================================
// GET CURRENT USER ID
// ======================================================

const getUserId = (req) => {

    return (
        req.user?.id ||
        req.user?._id ||
        req.user?.UserId ||
        req.user?.UserID
    );
};


// ======================================================
// CREATE PAYMENT CHECKOUT
//
// POST /payment/create/:questionnaireId
// ======================================================

exports.CreatePaymentCheckout = async (
    req,
    res
) => {

    try {

        const userId =
            getUserId(req);


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        const questionnaireId =
            req.params.questionnaireId;


        if (!questionnaireId) {

            return res.status(400).json({

                success: false,

                message:
                    "Questionnaire ID is required."

            });

        }


        // ==================================================
        // GET QUESTIONNAIRE
        // ==================================================

        const questionnaire =
            await Questionnaire.findOne({

                _id:
                    questionnaireId,

                UserId:
                    userId

            });


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Questionnaire not found."

            });

        }


        // ==================================================
        // QUESTIONNAIRE MUST BE SUBMITTED
        // ==================================================

        if (
            questionnaire.Status !==
            "Submitted"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Only submitted applications can be paid for."

            });

        }


        // ==================================================
        // CHECK EXISTING PAYMENT
        // ==================================================

        if (
            questionnaire.PaymentId &&
            questionnaire.PaymentStatus ===
            "SUCCEEDED"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "This application has already been paid for."

            });

        }


        // ==================================================
        // GET ACTIVE PAYMENT FEE
        // ==================================================

        const fee =
            await PaymentFee.findOne({

                Active: true

            })
                .sort({

                    EffectiveFrom:
                        -1

                });


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "No active application fee has been configured."

            });

        }


        // ==================================================
        // PREVENT DUPLICATE PENDING PAYMENTS
        // ==================================================

        let payment = null;


        if (
            questionnaire.PaymentId
        ) {

            payment =
                await Payment.findOne({

                    _id:
                        questionnaire.PaymentId,

                    UserId:
                        userId

                });

        }


        // ==================================================
        // CREATE PAYMENT RECORD
        // ==================================================

        if (!payment) {

            payment = await Payment.create({
                PaymentID: generatePaymentId(),

                UserId: userId,

                QuestionnaireId: questionnaire._id,

                FeeId: fee._id,

                FeeCode: fee.Code,

                FeeVersion: fee.Version,

                Amount: fee.Amount,

                Currency: fee.Currency,

                Status: "PENDING",

                Metadata: {
                    QuestionnaireId: questionnaire._id.toString(),
                    FeeName: fee.Name
                }
            });
           
            questionnaire.PaymentId =
                payment._id;


            questionnaire.PaymentStatus =
                "PENDING";


            await questionnaire.save();

        }


        // ==================================================
        // CREATE STRIPE CHECKOUT SESSION
        // ==================================================


        const checkoutSession =
            await stripe.checkout.sessions.create({
                mode: "payment",

                managed_payments: {
                    enabled: false
                },
                

                line_items: [
                    {
                        price_data: {
                            currency:
                                fee.Currency.toLowerCase(),

                            product_data: {
                                name: fee.Name,

                                description:
                                    fee.Description ||
                                    "House design application fee"
                            },

                            unit_amount:
                                Math.round(
                                    Number(fee.Amount) * 100
                                )
                        },

                        quantity: 1
                    }
                ],

                metadata: {
                    PaymentId:
                        payment._id.toString(),

                    PaymentID:
                        payment.PaymentID,

                    QuestionnaireId:
                        questionnaire._id.toString(),

                    UserId:
                        userId.toString(),

                    FeeCode:
                        fee.Code,

                    FeeVersion:
                        fee.Version.toString()
                },

                success_url:
                    `${env.FrontendURL}/client/payment/success?session_id={CHECKOUT_SESSION_ID}`,

                cancel_url:
                    `${env.FrontendURL}/client/payment/cancelled?questionnaireId=${questionnaire._id}`
            });


        // ==================================================
        // SAVE STRIPE SESSION
        // ==================================================

        payment.StripeCheckoutSessionId =
            checkoutSession.id;


        payment.Status =
            "PROCESSING";


        await payment.save();


        questionnaire.PaymentStatus =
            "PROCESSING";


        await questionnaire.save();


        // ==================================================
        // RESPONSE
        // ==================================================

        return res.status(201).json({

            success: true,

            message:
                "Stripe checkout session created.",

            data: {

                paymentId:
                    payment._id,

                paymentID:
                    payment.PaymentID,

                amount:
                    payment.Amount,

                currency:
                    payment.Currency,

                feeCode:
                    payment.FeeCode,

                feeVersion:
                    payment.FeeVersion,

                status:
                    payment.Status,

                checkoutSessionId:
                    checkoutSession.id,

                checkoutUrl:
                    checkoutSession.url

            }

        });


    } catch (error) {

        console.error(
            "CreatePaymentCheckout ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to create payment checkout.",

            error:
                env.NODE_ENV ===
                    "development"
                    ? error.message
                    : undefined

        });

    }

};
// ======================================================
// GET PAYMENT
//
// GET /payment/:id
// ======================================================

exports.GetPayment = async (
    req,
    res
) => {

    try {

        const userId =
            getUserId(req);


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        const payment =
            await Payment
                .findOne({

                    _id:
                        req.params.id,

                    UserId:
                        userId

                })
                .populate(
                    "FeeId"
                );


        if (!payment) {

            return res.status(404).json({

                success: false,

                message:
                    "Payment not found."

            });

        }


        return res.status(200).json({

            success: true,

            data:
                payment

        });


    } catch (error) {

        console.error(
            "GetPayment ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};
// ======================================================
// GET PAYMENT FOR QUESTIONNAIRE
//
// GET /payment/questionnaire/:questionnaireId
// ======================================================

exports.GetQuestionnairePayment = async (
    req,
    res
) => {

    try {

        const userId =
            getUserId(req);


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        const questionnaire =
            await Questionnaire.findOne({

                _id:
                    req.params.questionnaireId,

                UserId:
                    userId

            });


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Questionnaire not found."

            });

        }


        if (!questionnaire.PaymentId) {

            return res.status(200).json({

                success: true,

                hasPayment: false,

                data: null

            });

        }


        const payment =
            await Payment.findOne({

                _id:
                    questionnaire.PaymentId,

                UserId:
                    userId

            });


        return res.status(200).json({

            success: true,

            hasPayment:
                !!payment,

            data:
                payment

        });


    } catch (error) {

        console.error(
            "GetQuestionnairePayment ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};
// ======================================================
// STRIPE WEBHOOK
//
// POST /payment/webhook
// ======================================================

exports.StripeWebhook = async (req, res) => {
    console.log("=================================");
    console.log("STRIPE WEBHOOK RECEIVED");
    console.log("=================================");
    

        console.log("WEBHOOK DIAGNOSTICS:", {
    bodyIsBuffer: Buffer.isBuffer(req.body),
    bodyType: typeof req.body,
    signaturePresent: !!req.headers["stripe-signature"],
    webhookSecretLoaded: !!env.STRIPE_WEBHOOK_SECRET,
    webhookSecretLength: env.STRIPE_WEBHOOK_SECRET?.length
});
    let event;

  

console.log("==================================");
    // 1. Verify Stripe signature
    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            req.headers["stripe-signature"],
            env.STRIPE_WEBHOOK_SECRET
        );

        console.log("Verified event:", event.type);

    } catch (error) {
        console.error("WEBHOOK SIGNATURE ERROR:", error.message);

        return res.status(400).send(
            `Webhook Error: ${error.message}`
        );
    }

    try {
        // 2. Handle successful Checkout events
        const successfulEvents = [
            "checkout.session.completed",
            "checkout.session.async_payment_succeeded"
        ];

        if (!successfulEvents.includes(event.type)) {
            console.log("Ignoring event:", event.type);

            return res.status(200).json({
                received: true
            });
        }

        const session = event.data.object;

        console.log("Checkout Session:", session.id);
        console.log("Payment status:", session.payment_status);
        console.log("Session metadata:", session.metadata);

        // 3. Confirm Stripe actually received the money
        if (session.payment_status !== "paid") {
            console.log(
                "Checkout completed, but payment is not paid yet."
            );

            return res.status(200).json({
                received: true,
                message: "Payment is not yet paid."
            });
        }

        // 4. Find the Payment record
        const paymentId = session.metadata?.PaymentId;

        let payment = await Payment.findOne({
            StripeCheckoutSessionId: session.id
        });

        // Fallback to PaymentId metadata
        if (!payment && paymentId) {
            payment = await Payment.findById(paymentId);
        }

        if (!payment) {
            console.error(
                "Payment record not found for session:",
                session.id
            );

            // Return 500 so Stripe retries delivery.
            return res.status(500).json({
                success: false,
                message: "Payment record not found."
            });
        }

        console.log("Payment found:", payment.PaymentID);

        // 5. Update Payment
        payment.Status = "SUCCEEDED";
        payment.StripeCheckoutSessionId = session.id;
        payment.PaidAt = payment.PaidAt || new Date();
        payment.FailureReason = null;

        if (session.payment_intent) {
            payment.StripePaymentIntentId =
                typeof session.payment_intent === "string"
                    ? session.payment_intent
                    : session.payment_intent.id;
        }

        if (session.customer) {
            payment.StripeCustomerId =
                typeof session.customer === "string"
                    ? session.customer
                    : session.customer.id;
        }

        await payment.save();

        console.log("PAYMENT UPDATED TO SUCCEEDED");

        // 6. Find Questionnaire using Payment.QuestionnaireId
        if (!payment.QuestionnaireId) {
            console.error(
                "Payment has no QuestionnaireId:",
                payment._id
            );

            return res.status(500).json({
                success: false,
                message: "QuestionnaireId missing from Payment."
            });
        }

        const questionnaire = await Questionnaire.findById(
            payment.QuestionnaireId
        );

        if (!questionnaire) {
            console.error(
                "Questionnaire not found:",
                payment.QuestionnaireId
            );

            return res.status(500).json({
                success: false,
                message: "Questionnaire not found."
            });
        }

        // 7. Update Questionnaire payment status
        questionnaire.PaymentStatus = "SUCCEEDED";
        questionnaire.PaymentCompletedAt =
            questionnaire.PaymentCompletedAt || new Date();

        await questionnaire.save();

        console.log("QUESTIONNAIRE PAYMENT STATUS UPDATED");
        console.log("Payment:", payment.PaymentID);
        console.log("Payment Status:", payment.Status);
        console.log(
            "Questionnaire:",
            questionnaire._id.toString()
        );
        console.log(
            "Questionnaire Payment Status:",
            questionnaire.PaymentStatus
        );

        return res.status(200).json({
            received: true,
            success: true,
            message: "Payment successfully synchronized."
        });

    } catch (error) {
        console.error("WEBHOOK PROCESSING ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// ======================================================
// GET PAYMENT BY STRIPE CHECKOUT SESSION
// GET /payment/session/:sessionId
// ======================================================

exports.GetPaymentBySession = async (
    req,
    res
) => {

    try {

        const userId =
            getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message:
                    "User authentication required."
            });
        }

        const {
            sessionId
        } = req.params;

        if (!sessionId) {
            return res.status(400).json({
                success: false,
                message:
                    "Stripe session ID is required."
            });
        }

        const payment =
            await Payment.findOne({
                StripeCheckoutSessionId:
                    sessionId,
                UserId: userId
            });

        if (!payment) {

            return res.status(404).json({
                success: false,
                message:
                    "Payment could not be found."
            });

        }

        return res.status(200).json({
            success: true,
            data: payment
        });

    } catch (error) {

        console.error(
            "GetPaymentBySession ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to retrieve payment.",
            error: error.message
        });
    }
};


// =====================================================
// GET ALL PAYMENTS (ADMIN)
// GET /api/payment/all
// =====================================================


// =====================================================
// GET ALL PAYMENTS (ADMIN)
// GET /api/payment/all
// =====================================================

exports.GetAllPayments = async (req, res) => {
    try {

        // -------------------------------------------------
        // PAGINATION
        // -------------------------------------------------

        const page = Math.max(
            Number.parseInt(req.query.page, 10) || 1,
            1
        );

        const limit = Math.min(
            Math.max(
                Number.parseInt(req.query.limit, 10) || 10,
                1
            ),
            100
        );

        const skip = (page - 1) * limit;

        // -------------------------------------------------
        // QUERY PARAMETERS
        // -------------------------------------------------

        const {
            status,
            search,
            startDate,
            endDate
        } = req.query;

        // -------------------------------------------------
        // BUILD FILTER
        // -------------------------------------------------

        const filter = {};

        const allowedStatuses = [
            "PENDING",
            "PROCESSING",
            "SUCCEEDED",
            "FAILED",
            "CANCELLED",
            "REFUNDED"
        ];

        if (status && status !== "ALL") {

            const normalizedStatus = status.toUpperCase();

            if (!allowedStatuses.includes(normalizedStatus)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid payment status."
                });
            }

            filter.Status = normalizedStatus;
        }

        // -------------------------------------------------
        // SEARCH
        // -------------------------------------------------

        if (search && search.trim()) {

            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const searchRegex = new RegExp(
                escapedSearch,
                "i"
            );

            filter.$or = [
                { PaymentID: searchRegex },
                { FeeCode: searchRegex },
                { StripeCheckoutSessionId: searchRegex },
                { StripePaymentIntentId: searchRegex }
            ];
        }

        // -------------------------------------------------
        // DATE FILTER
        // Accepts YYYY-MM-DD
        // -------------------------------------------------

        if (startDate || endDate) {

            filter.createdAt = {};

            const validDate = (value) =>
                /^\d{4}-\d{2}-\d{2}$/.test(value) &&
                !Number.isNaN(Date.parse(`${value}T00:00:00.000Z`)) &&
                new Date(`${value}T00:00:00.000Z`)
                    .toISOString()
                    .startsWith(value);

            if (startDate) {

                if (!validDate(startDate)) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid start date. Use YYYY-MM-DD."
                    });
                }

                filter.createdAt.$gte = new Date(
                    `${startDate}T00:00:00.000Z`
                );
            }

            if (endDate) {

                if (!validDate(endDate)) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid end date. Use YYYY-MM-DD."
                    });
                }

                const nextDay = new Date(
                    `${endDate}T00:00:00.000Z`
                );

                nextDay.setUTCDate(
                    nextDay.getUTCDate() + 1
                );

                filter.createdAt.$lt = nextDay;
            }

            if (
                startDate &&
                endDate &&
                startDate > endDate
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Start date cannot be after end date."
                });
            }
        }

        // -------------------------------------------------
        // FETCH PAYMENTS
        // -------------------------------------------------

        const [
            payments,
            totalPayments,
            statusStatistics
        ] = await Promise.all([

            Payment.find(filter)

                .populate("FeeId")

                .populate({
                    path: "QuestionnaireId",
                    select: "Status PaymentStatus PaymentCompletedAt"
                })

                .sort({
                    createdAt: -1,
                    _id: -1
                })

                .skip(skip)

                .limit(limit)

                .lean(),

            Payment.countDocuments(filter),

            Payment.aggregate([
                {
                    $group: {
                        _id: "$Status",
                        count: { $sum: 1 },
                        totalAmount: { $sum: "$Amount" }
                    }
                }
            ])

        ]);

        // -------------------------------------------------
        // PAYMENT STATISTICS
        // -------------------------------------------------

        const statistics = {
            total: 0,
            pending: 0,
            processing: 0,
            succeeded: 0,
            failed: 0,
            cancelled: 0,
            refunded: 0
        };

        statusStatistics.forEach((item) => {

            const key = item._id.toLowerCase();

            statistics.total += item.count;

            if (Object.prototype.hasOwnProperty.call(statistics, key)) {
                statistics[key] = item.count;
            }

        });

        // -------------------------------------------------
        // PAGINATION INFORMATION
        // -------------------------------------------------

        const totalPages = Math.ceil(
            totalPayments / limit
        );

        // -------------------------------------------------
        // RESPONSE
        // -------------------------------------------------

        return res.status(200).json({

            success: true,

            message: "Payments retrieved successfully.",

            count: payments.length,

            totalPayments,

            statistics,

            pagination: {
                currentPage: page,
                totalPages,
                limit,

                hasNextPage: page < totalPages,

                hasPreviousPage: page > 1
            },

            data: payments

        });

    } catch (error) {

        console.error(
            "GetAllPayments ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Failed to retrieve payments.",

            error:
                process.env.NODE_ENV === "development"
                    ? error.message
                    : undefined

        });

    }
};
