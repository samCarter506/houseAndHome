const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
    {
        PaymentID: {
            type: String,
            required: true,
            unique: true,
            index: true
        },

        UserId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SysUsers",
            required: true,
            index: true
        },

        FeeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "PaymentFees",
            required: true
        },

        FeeCode: {
            type: String,
            required: true
        },

        FeeVersion: {
            type: Number,
            required: true
        },

        Amount: {
            type: Number,
            required: true,
            min: 0
        },

        Currency: {
            type: String,
            required: true,
            uppercase: true
        },

        Status: {
            type: String,
            enum: [
                "PENDING",
                "PROCESSING",
                "SUCCEEDED",
                "FAILED",
                "CANCELLED",
                "REFUNDED"
            ],
            default: "PENDING",
            index: true
        },
        StripePaymentIntentId: {
            type: String,
            unique: true,
            sparse: true,
            index: true
        },

        StripeCheckoutSessionId: {
            type: String,
            unique: true,
            sparse: true,
            index: true
        },

        StripeCustomerId: {
            type: String,
            default: null
        },

        PaidAt: {
            type: Date,
            default: null
        },

        FailureReason: {
            type: String,
            default: null
        },

        Metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        },
        QuestionnaireId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Questionnaire",
            required: true,
            index: true
        },
    },
    {
        collection: "Payments",
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Payments",
    paymentSchema
);
