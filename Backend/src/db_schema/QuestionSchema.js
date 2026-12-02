const mongoose = require("mongoose");


// =====================================================
// QUESTION OPTION SCHEMA
// =====================================================

const QuestionOptionSchema =
    new mongoose.Schema(
        {
            Label: {
                type: String,
                required: true,
                trim: true
            },

            Value: {
                type: String,
                required: true,
                trim: true
            }
        },
        {
            // Each option can have its own MongoDB _id
            _id: true
        }
    );


// =====================================================
// QUESTION VALIDATION SCHEMA
// =====================================================

const QuestionValidationSchema =
    new mongoose.Schema(
        {
            Min: {
                type: Number,
                default: null
            },

            Max: {
                type: Number,
                default: null
            },

            Pattern: {
                type: String,
                default: ""
            }
        },
        {
            _id: false
        }
    );


// =====================================================
// MAIN QUESTION SCHEMA
// =====================================================

const QuestionnaireQuestionSchema =
    new mongoose.Schema(
        {

            // ---------------------------------------------
            // SECTION
            // ---------------------------------------------

            SectionId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "QuestionnaireSection",
                required: true
            },


            // ---------------------------------------------
            // QUESTION LABEL
            // ---------------------------------------------

            Label: {
                type: String,
                required: true,
                trim: true
            },


            // ---------------------------------------------
            // FIELD NAME
            // Example:
            // PropertyInformation.Province
            // ---------------------------------------------

            FieldName: {
                type: String,
                required: true,
                trim: true
            },


            // ---------------------------------------------
            // QUESTION DESCRIPTION
            // ---------------------------------------------

            Description: {
                type: String,
                default: ""
            },


            // ---------------------------------------------
            // INPUT TYPE
            // ---------------------------------------------

            Type: {
                type: String,
                required: true,
                trim: true,

                enum: [
                    "text",
                    "email",
                    "phone",
                    "number",
                    "textarea",
                    "select",
                    "dropdown",
                    "switch",
                    "date"
                ]
            },


            // ---------------------------------------------
            // PLACEHOLDER
            // ---------------------------------------------

            Placeholder: {
                type: String,
                default: ""
            },


            // ---------------------------------------------
            // REQUIRED
            // ---------------------------------------------

            Required: {
                type: Boolean,
                default: false
            },


            // ---------------------------------------------
            // DISPLAY ORDER
            // ---------------------------------------------

            Order: {
                type: Number,
                default: 1
            },


            // ---------------------------------------------
            // DEFAULT VALUE
            // ---------------------------------------------

            DefaultValue: {
                type: mongoose.Schema.Types.Mixed,
                default: null
            },


            // ---------------------------------------------
            // DROPDOWN OPTIONS
            //
            // Example:
            //
            // [
            //     {
            //         Label: "Gauteng",
            //         Value: "Gauteng"
            //     }
            // ]
            // ---------------------------------------------

            Options: {
                type: [QuestionOptionSchema],
                default: []
            },


            // ---------------------------------------------
            // VALIDATION
            // ---------------------------------------------

            Validation: {
                type: QuestionValidationSchema,
                default: {}
            }

        },
        {
            timestamps: true
        }
    );


// =====================================================
// INDEX
// =====================================================

QuestionnaireQuestionSchema.index({
    SectionId: 1,
    Order: 1
});


// =====================================================
// EXPORT
// =====================================================

module.exports =
    mongoose.model(
        "Questions",
        QuestionnaireQuestionSchema
    );