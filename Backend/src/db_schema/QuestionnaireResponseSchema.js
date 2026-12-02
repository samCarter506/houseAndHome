const mongoose = require("mongoose");

const QuestionnaireResponseSchema = new mongoose.Schema({

    UserId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User"

    },

    TemplateId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "QuestionnaireTemplate"

    },

    Status: {

        type: String,

        default: "Draft"

    },

    Answers: mongoose.Schema.Types.Mixed

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "QuestionnaireResponse",
    QuestionnaireResponseSchema
);