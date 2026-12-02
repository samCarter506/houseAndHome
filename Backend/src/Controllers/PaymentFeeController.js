const mongoose = require("mongoose");
const PaymentFee =
    require("../db_schema/FeeConfiguration");


// ======================================================
// CREATE FEE
// ======================================================




const CreateFee = async (req, res) => {

    try {

        const {
            Code,
            Name,
            Description,
            Amount,
            Currency,
            Active
        } = req.body;


        // --------------------------------------------------
        // VALIDATION
        // --------------------------------------------------

        if (
            !Code ||
            !Name ||
            Amount === undefined ||
            !Currency
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Code, name, amount and currency are required."
            });

        }


        if (Number(Amount) < 0) {

            return res.status(400).json({
                success: false,
                message:
                    "Amount cannot be negative."
            });

        }


        // --------------------------------------------------
        // CHECK DUPLICATE CODE
        // --------------------------------------------------

        const existingFee =
            await PaymentFee.findOne({
                Code:
                    Code.trim().toUpperCase()
            });


        if (existingFee) {

            return res.status(409).json({
                success: false,
                message:
                    "A payment fee with this code already exists."
            });

        }


        // --------------------------------------------------
        // CREATE FEE
        // --------------------------------------------------

        const fee =
            await PaymentFee.create({

                Code:
                    Code.trim().toUpperCase(),

                Name:
                    Name.trim(),

                Description:
                    Description
                        ? Description.trim()
                        : null,

                Amount:
                    Number(Amount),

                Currency:
                    Currency.trim().toUpperCase(),

                Active:
                    Active !== false,

                Version:
                    1,

                EffectiveFrom:
                    new Date(),

                // IMPORTANT
                CreatedBy:
                    req.user.id,

                UpdatedBy:
                    null

            });


        // --------------------------------------------------
        // RESPONSE
        // --------------------------------------------------

        return res.status(201).json({

            success: true,

            message:
                "Payment fee created successfully.",

            data:
                fee

        });


    } catch (err) {

        console.error(
            "CreateFee ERROR:",
            err
        );

        return res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};


// ======================================================
// GET ALL FEES
// ======================================================

const GetFees = async (req, res) => {

    try {

        const fees =
            await PaymentFee.find()
                .populate(
                    "CreatedBy",
                    "UserID FirstName LastName Email"
                )
                .populate(
                    "UpdatedBy",
                    "UserID FirstName LastName Email"
                )
                .sort({
                    CreatedAt: -1
                });


        return res.status(200).json({

            success: true,

            data: fees

        });

    } catch (error) {

        console.error(
            "GetFees:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to load payment fees"

        });

    }

};


// ======================================================
// GET SINGLE FEE
// ======================================================

const GetFeeById = async (req, res) => {

    try {

        const {
            id
        } = req.params;


        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid payment fee ID"

            });

        }


        const fee =
            await PaymentFee.findById(id)
                .populate(
                    "CreatedBy",
                    "UserID FirstName LastName Email"
                )
                .populate(
                    "UpdatedBy",
                    "UserID FirstName LastName Email"
                );


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "Payment fee not found"

            });

        }


        return res.status(200).json({

            success: true,

            data: fee

        });

    } catch (error) {

        console.error(
            "GetFeeById:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to load payment fee"

        });

    }

};


// ======================================================
// UPDATE FEE
// ======================================================

const UpdateFee = async (req, res) => {

    try {

        const {
            id
        } = req.params;


        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid payment fee ID"

            });

        }


        const fee =
            await PaymentFee.findById(id);


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "Payment fee not found"

            });

        }


        const {
            Name,
            Description,
            Amount,
            Currency
        } = req.body;


        // ----------------------------------------------
        // VALIDATE AMOUNT
        // ----------------------------------------------

        if (
            Amount !== undefined &&
            (
                Number.isNaN(Number(Amount)) ||
                Number(Amount) < 0
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Amount must be a valid non-negative number"

            });

        }


        // ----------------------------------------------
        // UPDATE
        // ----------------------------------------------

        if (Name !== undefined) {

            fee.Name =
                String(Name).trim();

        }


        if (Description !== undefined) {

            fee.Description =
                Description
                    ? String(Description).trim()
                    : null;

        }


        if (Amount !== undefined) {

            fee.Amount =
                Number(Amount);

        }


        if (Currency !== undefined) {

            fee.Currency =
                String(Currency)
                    .trim()
                    .toUpperCase();

        }


        fee.Version =
            Number(fee.Version || 1) + 1;


        fee.UpdatedBy =
            req.user.userId;


        await fee.save();


        return res.status(200).json({

            success: true,

            message:
                "Payment fee updated successfully",

            data: fee

        });

    } catch (error) {

        console.error(
            "UpdateFee:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to update payment fee"

        });

    }

};


// ======================================================
// ACTIVATE FEE
// ======================================================
const ActivateFee = async (req, res) => {

    try {

        const fee = await PaymentFee.findByIdAndUpdate(
            req.params.id,
            {
                Active: true,
                UpdatedBy: req.user.id
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!fee) {

            return res.status(404).json({
                success: false,
                message: "Payment fee not found."
            });

        }

        return res.status(200).json({
            success: true,
            message: "Payment fee activated successfully.",
            data: fee
        });

    } catch (err) {

        console.error("ActivateFee ERROR:", err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ======================================================
// DEACTIVATE FEE
// ======================================================
const DeactivateFee = async (req, res) => {

    try {

        const fee = await PaymentFee.findByIdAndUpdate(
            req.params.id,
            {
                Active: false,
                UpdatedBy: req.user.id
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!fee) {

            return res.status(404).json({
                success: false,
                message: "Payment fee not found."
            });

        }

        return res.status(200).json({
            success: true,
            message: "Payment fee deactivated successfully.",
            data: fee
        });

    } catch (err) {

        console.error("DeactivateFee ERROR:", err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

const GetActivePaymentFee = async (req, res) => {
    try {
        const fee = await PaymentFee
            .findOne({
                Active: true
            })
            .sort({
                EffectiveFrom: -1
            });

        if (!fee) {
            return res.status(404).json({
                success: false,
                message:
                    "No active application fee has been configured."
            });
        }

        return res.status(200).json({
            success: true,
            data: fee
        });

    } catch (error) {
        console.error(
            "GetActivePaymentFee ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to retrieve active payment fee.",
            error: error.message
        });
    }
};
module.exports = {
    CreateFee,
    GetFees,
    GetFeeById,
    GetActivePaymentFee,
    UpdateFee,
    ActivateFee,
    DeactivateFee
};