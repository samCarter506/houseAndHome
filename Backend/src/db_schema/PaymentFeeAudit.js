const mongoose = require("mongoose");

const paymentFeeAuditSchema = new mongoose.Schema(
{
// =====================================================
// FEE REFERENCE
// =====================================================

    PaymentFeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "PaymentFees",
        required: true,
        index: true
    },


    // =====================================================
    // ADMIN USER
    // =====================================================

    ChangedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SysUsers",
        required: true,
        index: true
    },


    // =====================================================
    // ACTION
    // =====================================================

    Action: {
        type: String,
        enum: [
            "CREATED",
            "UPDATED",
            "ACTIVATED",
            "DEACTIVATED"
        ],
        required: true,
        index: true
    },


    // =====================================================
    // FEE CODE
    // =====================================================

    FeeCode: {
        type: String,
        required: true,
        uppercase: true,
        trim: true,
        index: true
    },


    // =====================================================
    // VERSION
    // =====================================================

    OldVersion: {
        type: Number,
        default: null
    },

    NewVersion: {
        type: Number,
        required: true
    },


    // =====================================================
    // AMOUNT
    // =====================================================

    OldAmount: {
        type: Number,
        default: null,
        min: 0
    },

    NewAmount: {
        type: Number,
        required: true,
        min: 0
    },


    // =====================================================
    // CURRENCY
    // =====================================================

    Currency: {
        type: String,
        required: true,
        uppercase: true,
        trim: true
    },


    // =====================================================
    // STATUS
    // =====================================================

    OldActive: {
        type: Boolean,
        default: null
    },

    NewActive: {
        type: Boolean,
        required: true
    },


    // =====================================================
    // REASON
    // =====================================================

    Reason: {
        type: String,
        trim: true,
        maxlength: 500,
        default: null
    },


    // =====================================================
    // AUDIT DATE
    // =====================================================

    ChangedAt: {
        type: Date,
        default: Date.now,
        immutable: true,
        index: true
    }
},
{
    collection: "PaymentFeeAudits",
    timestamps: false
}


);

// =====================================================
// INDEXES
// =====================================================

paymentFeeAuditSchema.index({
PaymentFeeId: 1,
ChangedAt: -1
});

paymentFeeAuditSchema.index({
FeeCode: 1,
ChangedAt: -1
});

paymentFeeAuditSchema.index({
ChangedBy: 1,
ChangedAt: -1
});

// =====================================================
// EXPORT
// =====================================================

module.exports = mongoose.model(
"PaymentFeeAudit",
paymentFeeAuditSchema
);