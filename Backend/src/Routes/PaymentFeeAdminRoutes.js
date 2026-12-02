const express = require("express");

const router = express.Router();

const PaymentFeeController =
    require("../Controllers/PaymentFeeController");

const Authenticate =
    require("../middleware/JwtService");

// GET ALL FEES
router.get(
    "/",
    Authenticate,
    PaymentFeeController.GetFees
);

// GET ACTIVE FEE
router.get(
    "/active",
    Authenticate,
    PaymentFeeController.GetActivePaymentFee
);

// CREATE FEE
router.post(
    "/",
    Authenticate,
    PaymentFeeController.CreateFee
);

// UPDATE FEE
router.put(
    "/:id",
    Authenticate,
    PaymentFeeController.UpdateFee
);

// ACTIVATE FEE
router.patch(
    "/:id/activate",
    Authenticate,
    PaymentFeeController.ActivateFee
);

// DEACTIVATE FEE
router.patch(
    "/:id/deactivate",
    Authenticate,
    PaymentFeeController.DeactivateFee
);

// GET FEE BY ID
router.get(
    "/:id",
    Authenticate,
    PaymentFeeController.GetFeeById
);

module.exports = router;