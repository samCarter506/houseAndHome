const mongoose = require("mongoose");

const QuestionnaireTemplateSchema = new mongoose.Schema({

    Name: {
        type: String,
        required: true
    },

    Description: String,

    Active: {
        type: Boolean,
        default: true
    },

    Version: {
        type: Number,
        default: 1
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "QuestionnaireTemplate",
    QuestionnaireTemplateSchema
);