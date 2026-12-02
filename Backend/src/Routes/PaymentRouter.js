const express = require("express");

const router = express.Router();

const PaymentController =
    require("../Controllers/PaymentController");

const Authenticate =
    require("../middleware/JwtService");

// =====================================================
// CREATE STRIPE CHECKOUT
// POST /api/payment/create/:questionnaireId
// =====================================================

router.post(
    "/create/:questionnaireId",
    Authenticate,
    PaymentController.CreatePaymentCheckout
);


// =====================================================
// GET PAYMENT FOR QUESTIONNAIRE
// GET /api/payment/questionnaire/:questionnaireId
// =====================================================

router.get(
    "/questionnaire/:questionnaireId",
    Authenticate,
    PaymentController.GetQuestionnairePayment
);


// =====================================================
// GET PAYMENT BY STRIPE SESSION
// GET /api/payment/session/:sessionId
// =====================================================

router.get(
    "/session/:sessionId",
    Authenticate,
    PaymentController.GetPaymentBySession
);


// =====================================================
// GET PAYMENT BY ID
// GET /api/payment/:id
// =====================================================



// =====================================================
// ADMIN: GET ALL PAYMENTS
// GET /api/payment/all
// =====================================================

router.get(
    "/all",
    Authenticate,
    PaymentController.GetAllPayments
);

// =====================================================
// GET PAYMENT BY ID
// GET /api/payment/:id
// =====================================================

router.get(
    "/:id",
    Authenticate,
    PaymentController.GetPayment
);



module.exports = router;