
const mongoose = require("mongoose");

// ======================================================
// DESIGN FILE SUB-SCHEMA
// ======================================================

const DesignFileSchema = new mongoose.Schema(
    {
        FileName: {
            type: String,
            trim: true,
            default: null
        },

        OriginalName: {
            type: String,
            trim: true,
            default: null
        },

        FileUrl: {
            type: String,
            trim: true,
            default: null
        },

        PublicId: {
            type: String,
            trim: true,
            default: null
        },

        MimeType: {
            type: String,
            trim: true,
            default: null
        },

        FileSize: {
            type: Number,
            min: 0,
            default: null
        },

        ResourceType: {
            type: String,
            enum: ["image", "raw", "video"],
            default: null
        }
    },
    {
        _id: false
    }
);

// ======================================================
// HOUSE PLAN SCHEMA
// ======================================================

const HousePlanSchema = new mongoose.Schema(
    {
        QuestionnaireId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Questionnaire",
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

        Status: {
            type: String,
            enum: ["Processing", "Completed"],
            default: "Processing",
            index: true
        },

        DesignFile: {
            type: DesignFileSchema,
            default: () => ({})
        },
        // Backwards-compatible fields used by older uploads.
        DesignUrl: {
            type: String,
            trim: true,
            default: null
        },
        DesignPublicId: {
            type: String,
            trim: true,
            default: null
        },

        ArchitectNotes: {
            type: String,
            default: ""
        },

        UploadedAt: {
            type: Date,
            default: null
        },

        UploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SysUsers",
            default: null
        }
    },
    {
        timestamps: true
    }
);

// ======================================================
// MODEL EXPORT
// ======================================================

module.exports =
    mongoose.models.HousePlan ||
    mongoose.model("HousePlan", HousePlanSchema);
