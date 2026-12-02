const express = require("express");

const router = express.Router();

const PaymentFeeController =
    require("../Controllers/PaymentFeeController");

const Authenticate =
    require("../middleware/JwtService");


// =====================================================
// GET ACTIVE PAYMENT FEE
// GET /api/client/payment-fees/active
// =====================================================

router.get(
    "/active",
    Authenticate,
    PaymentFeeController.GetActivePaymentFee
);


module.exports = router;