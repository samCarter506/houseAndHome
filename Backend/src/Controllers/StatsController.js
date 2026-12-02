const User = require("../db_schema/user");
const Payment = require("../db_schema/Payment");
const Questionnaire = require("../db_schema/application");
const HousePlan = require("../db_schema/housePlan");

exports.Stats = async (req, res) => {
    try {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
        sixMonthsAgo.setDate(1);
        sixMonthsAgo.setHours(0, 0, 0, 0);

        const [
            totalUsers,
            totalApplications,
            totalPayments,
            totalHousePlans,
            completedHousePlans,
            processingHousePlans,
            applicationGroups,
            paymentGroups,
            revenueResult,
            monthlyGroups
        ] = await Promise.all([
            User.countDocuments(),
            Questionnaire.countDocuments(),
            Payment.countDocuments(),
            HousePlan.countDocuments(),
            HousePlan.countDocuments({ Status: "Completed" }),
            HousePlan.countDocuments({ Status: "Processing" }),
            Questionnaire.aggregate([
                { $group: { _id: "$Status", count: { $sum: 1 } } }
            ]),
            Payment.aggregate([
                { $group: { _id: "$Status", count: { $sum: 1 } } }
            ]),
            Payment.aggregate([
                { $match: { Status: "SUCCEEDED", Currency: "ZAR" } },
                { $group: { _id: null, total: { $sum: "$Amount" } } }
            ]),
            Questionnaire.aggregate([
                {
                    $addFields: {
                        activityDate: { $ifNull: ["$SubmittedAt", "$createdAt"] }
                    }
                },
                { $match: { activityDate: { $gte: sixMonthsAgo } } },
                {
                    $group: {
                        _id: {
                            year: { $year: "$activityDate" },
                            month: { $month: "$activityDate" }
                        },
                        value: { $sum: 1 }
                    }
                },
                { $sort: { "_id.year": 1, "_id.month": 1 } }
            ])
        ]);

        const applicationStatuses = Object.fromEntries(
            applicationGroups.map(item => [item._id || "Unknown", item.count])
        );
        const paymentStatuses = Object.fromEntries(
            paymentGroups.map(item => [item._id || "Unknown", item.count])
        );

        const monthlyApplications = monthlyGroups.map(item => ({
            label: new Date(item._id.year, item._id.month - 1, 1)
                .toLocaleDateString("en-ZA", { month: "short" }),
            value: item.value
        }));

        return res.status(200).json({
            success: true,
            data: {
                currency: "ZAR",
                totals: {
                    users: totalUsers,
                    applications: totalApplications,
                    payments: totalPayments,
                    successfulPayments: paymentStatuses.SUCCEEDED || 0,
                    housePlans: totalHousePlans,
                    completedHousePlans,
                    processingHousePlans,
                    revenue: revenueResult[0]?.total || 0
                },
                applicationStatuses,
                paymentStatuses,
                monthlyApplications
            }
        });
    } catch (error) {
        console.error("Dashboard statistics error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve dashboard statistics."
        });
    }
};
