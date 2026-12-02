const mongoose = require("mongoose");

const QuestionnaireSchema = new mongoose.Schema(
    {
        UserId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SysUsers",
            required: true,
            index: true
        },
        Status: {
            type: String,
            enum: [
                "Draft",
                "Submitted",
                "Under Review",
                "Approved",
                "Processing",
                "Completed",
                "Rejected"
            ],
            default: "Draft",
            index: true
        },

        CurrentStep: {
            type: Number,
            default: 0
        },

        Answers: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        },

        LastSavedAt: {
            type: Date,
            default: Date.now
        },

        SubmittedAt: {
            type: Date,
            default: null
        },
        PaymentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Payments",
            default: null,
            index: true
        },
        PaymentStatus: {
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

        PaymentCompletedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Questionnaire",
    QuestionnaireSchema
);
