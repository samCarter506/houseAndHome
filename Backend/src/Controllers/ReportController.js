const User = require("../db_schema/user");
const Payment = require("../db_schema/Payment");
const Questionnaire = require("../db_schema/application");
const HousePlan = require("../db_schema/housePlan");

const validDate = value => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

exports.GetReport = async (req, res) => {
    try {
        const type = String(req.query.type || "applications").toLowerCase();
        const startDate = validDate(req.query.startDate);
        const endDate = validDate(req.query.endDate);

        if (req.query.startDate && !startDate) {
            return res.status(400).json({ success: false, message: "Invalid start date." });
        }
        if (req.query.endDate && !endDate) {
            return res.status(400).json({ success: false, message: "Invalid end date." });
        }
        if (startDate && endDate && startDate > endDate) {
            return res.status(400).json({ success: false, message: "Start date must be before end date." });
        }

        const dateRange = {};
        if (startDate) dateRange.$gte = startDate;
        if (endDate) {
            const inclusiveEnd = new Date(endDate);
            inclusiveEnd.setHours(23, 59, 59, 999);
            dateRange.$lte = inclusiveEnd;
        }

        let records = [];

        if (type === "applications") {
            const filter = {};
            if (Object.keys(dateRange).length) filter.SubmittedAt = dateRange;

            records = await Questionnaire.find(filter)
                .select("Status PaymentStatus SubmittedAt PaymentCompletedAt UserId Answers createdAt")
                .populate("UserId", "UserID FirstName LastName Email")
                .sort({ SubmittedAt: -1, createdAt: -1 })
                .limit(5000)
                .lean();
        } else if (type === "payments") {
            const filter = {};
            if (Object.keys(dateRange).length) filter.createdAt = dateRange;

            records = await Payment.find(filter)
                .select("PaymentID Amount Currency Status FeeCode PaidAt UserId QuestionnaireId createdAt")
                .populate("UserId", "UserID FirstName LastName Email")
                .populate("QuestionnaireId", "Status PaymentStatus")
                .sort({ createdAt: -1 })
                .limit(5000)
                .lean();
        } else if (type === "houseplans") {
            const filter = {};
            if (Object.keys(dateRange).length) filter.createdAt = dateRange;

            records = await HousePlan.find(filter)
                .select("Status UserId QuestionnaireId DesignFile UploadedAt ArchitectNotes createdAt")
                .populate("UserId", "UserID FirstName LastName Email")
                .populate("QuestionnaireId", "Status PaymentStatus")
                .sort({ createdAt: -1 })
                .limit(5000)
                .lean();
        } else if (type === "users") {
            // User schema stores CreateDate as a sortable YYYY-MM-DD string.
            const filter = {};
            if (startDate || endDate) {
                const dateFilter = {};
                if (startDate) dateFilter.$gte = startDate.toISOString().slice(0, 10);
                if (endDate) dateFilter.$lte = endDate.toISOString().slice(0, 10);
                filter.CreateDate = dateFilter;
            }

            records = await User.find(filter)
                .select("UserID FirstName LastName Email PhoneNumber Active CreateDate Role")
                .sort({ CreateDate: -1 })
                .limit(5000)
                .lean();
        } else {
            return res.status(400).json({
                success: false,
                message: "Unsupported report type."
            });
        }

        return res.status(200).json({
            success: true,
            type,
            count: records.length,
            data: records
        });
    } catch (error) {
        console.error("GetReport error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to generate the requested report."
        });
    }
};
