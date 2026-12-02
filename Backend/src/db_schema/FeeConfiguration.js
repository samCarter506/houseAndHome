const mongoose = require("mongoose");

const paymentFeeSchema = new mongoose.Schema(
    {
        Code: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true
        },

        Name: {
            type: String,
            required: true,
            trim: true
        },

        Description: {
            type: String,
            default: null,
            trim: true
        },

        Amount: {
            type: Number,
            required: true,
            min: 0
        },

        Currency: {
            type: String,
            required: true,
            uppercase: true,
            default: "ZAR"
        },

        Active: {
            type: Boolean,
            default: true
        },

        Version: {
            type: Number,
            default: 1
        },

        EffectiveFrom: {
            type: Date,
            default: Date.now
        },

        CreatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SysUsers",
            required: true
        },

        UpdatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SysUsers",
            default: null
        }
    },
    {
        collection: "PaymentFees",
        timestamps: true
    }
);

module.exports = mongoose.model(
    "PaymentFees",
    paymentFeeSchema
);
