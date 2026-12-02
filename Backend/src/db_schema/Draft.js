const mongoose = require("mongoose");

const DraftSchema = new mongoose.Schema({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    Status: {
        type: String,
        enum: ["Draft", "Submitted"],
        default: "Draft"
    },

    CurrentStep: {
        type: Number,
        default: 1
    },

    Answers: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "CurrentSession",
    DraftSchema
);