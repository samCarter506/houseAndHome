const mongoose = require("mongoose");

const QuestionnaireSectionSchema =
    new mongoose.Schema({

        TemplateId: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "QuestionnaireTemplate",

            required: true

        },

        Name: {

            type: String,

            required: true

        },

        Description: {

            type: String

        },

        Order: {

            type: Number,

            default: 1

        },

        Active: {

            type: Boolean,

            default: true

        }

    }, {

        timestamps: true

    });

module.exports =
    mongoose.model(
        "QuestionnaireSection",
        QuestionnaireSectionSchema
    );