const PDFDocument = require("pdfkit");

const Questionnaire = require("../db_schema/application");

const {
    applicationClient
} = require("../middleware/RedisServer");


// ======================================================
// REDIS CONFIGURATION
// ======================================================

const CACHE_TTL = 600; // 10 minutes


// ======================================================
// REDIS HELPERS
// ======================================================

/**
 * Delete all application-related Redis caches.
 *
 * Redis DB2 = Applications
 */
const deleteApplicationCaches = async () => {

    try {

        // ------------------------------------------------
        // Delete all application cache keys
        // ------------------------------------------------

        const keys =
            await applicationClient.keys(
                "applications:*"
            );

        if (keys.length > 0) {

            await applicationClient.del(keys);

        }


        // ------------------------------------------------
        // Delete individual questionnaire caches
        // ------------------------------------------------

        const questionnaireKeys =
            await applicationClient.keys(
                "questionnaire:*"
            );

        if (questionnaireKeys.length > 0) {

            await applicationClient.del(
                questionnaireKeys
            );

        }


        console.log(
            "Redis DB2 application cache cleared."
        );


    } catch (error) {

        console.error(
            "deleteApplicationCaches ERROR:",
            error
        );

    }

};


/**
 * Delete one application cache.
 */
const deleteQuestionnaireCache = async (questionnaireId) => {

    try {

        await applicationClient.del(
            `questionnaire:${questionnaireId}`
        );

    } catch (error) {

        console.error(
            "deleteQuestionnaireCache ERROR:",
            error
        );

    }

};


// ======================================================
// GET SUBMITTED QUESTIONNAIRES
// GET /questionnaire/submitted
// ======================================================

exports.GetSubmittedQuestionnaires = async (req, res) => {
    try {
        const page = Math.max(
            parseInt(req.query.page) || 1,
            1
        );

        const limit = Math.min(
            Math.max(
                parseInt(req.query.limit) || 10,
                1
            ),
            100
        );

        const search = (req.query.search || "").trim();

        const skip = (page - 1) * limit;

        // ------------------------------------------------
        // Redis DB2 cache key for paginated list
        // ------------------------------------------------

        const cacheKey =
            `applications:submitted:${page}:${limit}:${search}`;

        const cached =
            await applicationClient.get(cacheKey);

        if (cached) {
            console.log(
                `GetSubmittedQuestionnaires: Redis DB2 - ${cacheKey}`
            );

            return res.status(200).json(
                JSON.parse(cached)
            );
        }

        // ------------------------------------------------
        // MongoDB filter
        // ------------------------------------------------

        const filter = {
            Status: "Submitted"
        };

        if (search) {
            filter.$or = [
                {
                    "PersonalInformation.FullName": {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    "PersonalInformation.Email": {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    "HouseInformation.HouseType": {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    "HouseInformation.ArchitecturalStyle": {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    "PropertyInformation.City": {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    "PropertyInformation.Suburb": {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        // ------------------------------------------------
        // Count
        // ------------------------------------------------

        const total =
            await Questionnaire.countDocuments(filter);

        // ------------------------------------------------
        // Fetch
        // ------------------------------------------------

        const questionnaires =
            await Questionnaire
                .find(filter)
                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )
                .sort({
                    updatedAt: -1
                })
                .skip(skip)
                .limit(limit)
                .lean();

        // ------------------------------------------------
        // Response
        // ------------------------------------------------

        const response = {
            success: true,
            data: questionnaires,
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
        };

        // ------------------------------------------------
        // Store each questionnaire individually
        // ------------------------------------------------

        for (const element of questionnaires) {

            const applicationKey =
                `Applications:${element._id}`;

            await applicationClient.set(
                applicationKey,
                JSON.stringify(element),
                {
                    EX: CACHE_TTL
                }
            );

            console.log(
                `Application saved to Redis DB2: ${applicationKey}`
            );
        }

        // ------------------------------------------------
        // Store paginated response in Redis DB2
        // ------------------------------------------------

        await applicationClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );

        console.log(
            `GetSubmittedQuestionnaires saved to Redis DB2: ${cacheKey}`
        );

        // ------------------------------------------------
        // Return response
        // ------------------------------------------------

        console.log(
            "GetSubmittedQuestionnaires: MongoDB"
        );

        return res.status(200).json(response);

    } catch (error) {

        console.error(
            "GetSubmittedQuestionnaires ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ======================================================
// GET APPLICATIONS REQUIRING ACTION
// GET /questionnaire/requiring-action
// ======================================================

exports.GetApplicationsRequiringAction = async (
    req,
    res
) => {

    try {

        const page =
            Math.max(
                parseInt(req.query.page) || 1,
                1
            );


        const limit =
            Math.min(
                Math.max(
                    parseInt(req.query.limit) || 10,
                    1
                ),
                100
            );


        const search =
            (req.query.search || "").trim();


        const status =
            req.query.status || "All";


        const skip =
            (page - 1) * limit;


        const cacheKey =
            `applications:action:${page}:${limit}:${status}:${search}`;


        // ------------------------------------------------
        // Redis DB2
        // ------------------------------------------------

        const cached =
            await applicationClient.get(
                cacheKey
            );


        if (cached) {

            console.log(
                "GetApplicationsRequiringAction: Redis DB2"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );

        }


        // ------------------------------------------------
        // Filter
        // ------------------------------------------------

        const filter = {

            Status: {

                $in: [

                    "Submitted",

                    "Under Review",

                    "Approved",

                    "Rejected"

                ]

            }

        };


        if (
            status &&
            status !== "All"
        ) {

            filter.Status = status;

        }


        // ------------------------------------------------
        // Search
        // ------------------------------------------------

        if (search) {

            filter.$or = [

                {
                    "PersonalInformation.FullName": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PersonalInformation.Email": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "HouseInformation.HouseType": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "HouseInformation.ArchitecturalStyle": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PropertyInformation.City": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PropertyInformation.Suburb": {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }


        // ------------------------------------------------
        // Count
        // ------------------------------------------------

        const total =
            await Questionnaire.countDocuments(
                filter
            );


        // ------------------------------------------------
        // Fetch
        // ------------------------------------------------

        const applications =
            await Questionnaire
                .find(filter)
                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )
                .sort({
                    updatedAt: -1
                })
                .skip(skip)
                .limit(limit)
                .lean();


        const response = {

            success: true,

            data: applications,

            total,

            page,

            limit,

            pages:
                Math.ceil(
                    total / limit
                )

        };


        await applicationClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetApplicationsRequiringAction ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message: error.message,

            data: [],

            total: 0

        });

    }

};


// ======================================================
// GET CURRENT QUESTIONNAIRE
// GET /questionnaire/current
// ======================================================

exports.GetCurrentQuestionnaire = async (
    req,
    res
) => {

    try {

        const userId =
            req.user?.id ||
            req.user?._id ||
            req.user?.UserId ||
            req.user?.UserID;


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        // ------------------------------------------------
        // Cache key
        // ------------------------------------------------

        const cacheKey =
            `applications:user:${userId}:current`;


        const cached =
            await applicationClient.get(
                cacheKey
            );


        if (cached) {

            console.log(
                "GetCurrentQuestionnaire: Redis DB2"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );

        }


        // ------------------------------------------------
        // MongoDB
        // ------------------------------------------------

        const questionnaire =
            await Questionnaire
                .findOne({
                    UserId: userId
                })
                .sort({
                    updatedAt: -1
                })
                .lean();


        // ------------------------------------------------
        // No application
        // ------------------------------------------------

        if (!questionnaire) {

            const response = {

                success: true,

                hasApplication: false,

                canCreateApplication: true,

                data: null

            };


            await applicationClient.set(
                cacheKey,
                JSON.stringify(response),
                {
                    EX: CACHE_TTL
                }
            );


            return res.status(200).json(
                response
            );

        }


        // ------------------------------------------------
        // Rejected applications can create a new one
        // ------------------------------------------------

        const canCreateApplication =
            questionnaire.Status === "Rejected";


        const response = {

            success: true,

            hasApplication: true,

            canCreateApplication,

            status:
                questionnaire.Status,

            data:
                questionnaire

        };


        await applicationClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetCurrentQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// CREATE QUESTIONNAIRE
// POST /questionnaire/draft
// ======================================================

exports.CreateQuestionnaire = async (
    req,
    res
) => {

    try {

        const userId =
            req.user?.id ||
            req.user?._id ||
            req.user?.UserId ||
            req.user?.UserID;


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        // ------------------------------------------------
        // Find latest application
        // ------------------------------------------------

        const existingApplication =
            await Questionnaire
                .findOne({
                    UserId: userId
                })
                .sort({
                    updatedAt: -1
                });


        // ------------------------------------------------
        // NO APPLICATION
        // ------------------------------------------------

        if (!existingApplication) {

            const questionnaire =
                await Questionnaire.create({

                    UserId: userId,

                    Status: "Draft",

                    CurrentStep: 0,

                    Answers: {},

                    AdditionalRequirements: {

                        InspirationImages: []

                    },

                    LastSavedAt: new Date(),

                    SubmittedAt: null

                });


            // Clear current user cache
            await applicationClient.del(
                `applications:user:${userId}:current`
            );


            return res.status(201).json({

                success: true,

                message:
                    "Application draft created successfully.",

                questionnaire

            });

        }


        // ------------------------------------------------
        // EXISTING DRAFT
        // ------------------------------------------------

        if (
            existingApplication.Status === "Draft"
        ) {

            return res.status(200).json({

                success: true,

                existing: true,

                message:
                    "You already have an application draft.",

                questionnaire:
                    existingApplication

            });

        }


        // ------------------------------------------------
        // REJECTED
        // ------------------------------------------------

        if (
            existingApplication.Status === "Rejected"
        ) {

            const questionnaire =
                await Questionnaire.create({

                    UserId: userId,

                    Status: "Draft",

                    CurrentStep: 0,

                    Answers: {},

                    AdditionalRequirements: {

                        InspirationImages: []

                    },

                    LastSavedAt: new Date(),

                    SubmittedAt: null

                });


            await applicationClient.del(
                `applications:user:${userId}:current`
            );


            return res.status(201).json({

                success: true,

                message:
                    "You may submit a new application because your previous application was rejected.",

                questionnaire

            });

        }


        // ------------------------------------------------
        // ACTIVE APPLICATION
        // ------------------------------------------------

        return res.status(409).json({

            success: false,

            canCreateApplication: false,

            status:
                existingApplication.Status,

            message:
                "You already have an active application. You can only submit a new application after your previous application has been rejected.",

            questionnaire:
                existingApplication

        });


    } catch (error) {

        console.error(
            "CreateQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to create questionnaire.",

            error:
                process.env.NODE_ENV === "development"
                    ? error.message
                    : undefined

        });

    }

};


// ======================================================
// UPDATE DRAFT
// PUT /questionnaire/draft/:id
// ======================================================

exports.UpdateDraft = async (
    req,
    res
) => {

    try {

        const questionnaireId =
            req.params.id;


        const {
            currentStep,
            data
        } = req.body;


        const userId =
            req.user?.id ||
            req.user?._id ||
            req.user?.UserId ||
            req.user?.UserID;


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        // ------------------------------------------------
        // Find draft
        // ------------------------------------------------

        const questionnaire =
            await Questionnaire.findOne({

                _id:
                    questionnaireId,

                UserId:
                    userId,

                Status:
                    "Draft"

            });


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Draft questionnaire not found."

            });

        }


        // ------------------------------------------------
        // Current step
        // ------------------------------------------------

        if (
            currentStep !== undefined
        ) {

            questionnaire.CurrentStep =
                Number(currentStep);

        }


        // ------------------------------------------------
        // Answers
        // ------------------------------------------------

        if (
            data !== undefined &&
            typeof data === "object" &&
            !Array.isArray(data)
        ) {

            questionnaire.Answers = {

                ...(questionnaire.Answers || {}),

                ...data

            };

        }


        questionnaire.LastSavedAt =
            new Date();


        await questionnaire.save();


        // ------------------------------------------------
        // Clear caches
        // ------------------------------------------------

        await deleteQuestionnaireCache(
            questionnaireId
        );

        await applicationClient.del(
            `applications:user:${userId}:current`
        );

        await applicationClient.del(
            "applications:all"
        );


        return res.status(200).json({

            success: true,

            message:
                "Draft saved successfully.",

            data:
                questionnaire

        });


    } catch (error) {

        console.error(
            "UpdateDraft ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// GET SINGLE QUESTIONNAIRE
// GET /questionnaire/:id
// ======================================================

exports.GetQuestionnaire = async (
    req,
    res
) => {

    try {

        const userId =
            req.user?.id ||
            req.user?._id ||
            req.user?.UserId ||
            req.user?.UserID;


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        // ------------------------------------------------
        // Get from Mongo first for authorization
        // ------------------------------------------------

        const questionnaire =
            await Questionnaire
                .findById(
                    req.params.id
                )
                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                );


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Questionnaire not found."

            });

        }


        // ------------------------------------------------
        // Admin check
        // ------------------------------------------------

        const roles =
            req.user?.UserRole || [];


        const isAdmin =
            roles.includes("Admin") ||
            roles.includes("Administrator");


        // ------------------------------------------------
        // Authorization
        // ------------------------------------------------

        if (!isAdmin) {

            const questionnaireUserId =
                questionnaire.UserId?._id?.toString();


            if (
                !questionnaireUserId ||
                questionnaireUserId !==
                userId.toString()
            ) {

                return res.status(403).json({

                    success: false,

                    message:
                        "You are not authorized to view this questionnaire."

                });

            }

        }


        const response = {

            success: true,

            data:
                questionnaire

        };


        // ------------------------------------------------
        // Cache in Redis DB2
        // ------------------------------------------------

        await applicationClient.set(
            `questionnaire:${req.params.id}`,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// SUBMIT QUESTIONNAIRE
// POST /questionnaire/submit/:id
// ======================================================

exports.SubmitQuestionnaire = async (
    req,
    res
) => {

    try {

        const userId =
            req.user?.id ||
            req.user?._id ||
            req.user?.UserId ||
            req.user?.UserID;


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        const questionnaire =
            await Questionnaire.findOne({

                _id:
                    req.params.id,

                UserId:
                    userId,

                Status:
                    "Draft"

            });


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Draft questionnaire not found."

            });

        }


        // ------------------------------------------------
        // Validate answers
        // ------------------------------------------------

        if (
            !questionnaire.Answers ||
            Object.keys(
                questionnaire.Answers
            ).length === 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please complete the questionnaire."

            });

        }


        questionnaire.Status =
            "Submitted";


        questionnaire.SubmittedAt =
            new Date();


        questionnaire.LastSavedAt =
            new Date();


        await questionnaire.save();


        // ------------------------------------------------
        // Clear DB2 cache
        // ------------------------------------------------

        await deleteApplicationCaches();


        await applicationClient.del(
            `applications:user:${userId}:current`
        );


        return res.status(200).json({

            success: true,

            message:
                "Questionnaire submitted successfully.",

            data:
                questionnaire

        });


    } catch (error) {

        console.error(
            "SubmitQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// DELETE QUESTIONNAIRE
// DELETE /questionnaire/:id
// ======================================================

exports.DeleteQuestionnaire = async (
    req,
    res
) => {

    try {

        const userId =
            req.user?.id ||
            req.user?._id ||
            req.user?.UserId ||
            req.user?.UserID;


        if (!userId) {

            return res.status(401).json({

                success: false,

                message:
                    "User authentication required."

            });

        }


        const questionnaire =
            await Questionnaire.findOneAndDelete({

                _id:
                    req.params.id,

                UserId:
                    userId,

                Status:
                    "Draft"

            });


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Draft questionnaire not found."

            });

        }


        await deleteApplicationCaches();


        await applicationClient.del(
            `applications:user:${userId}:current`
        );


        return res.status(200).json({

            success: true,

            message:
                "Questionnaire deleted successfully."

        });


    } catch (error) {

        console.error(
            "DeleteQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// GET APPLICATIONS
// GET /questionnaire/applications
// ======================================================

exports.GetApplications = async (
    req,
    res
) => {

    try {

        const {
            status,
            search
        } = req.query;


        const cacheKey =
            `applications:list:${status || "all"}:${search || "none"}`;


        // ------------------------------------------------
        // Redis DB2
        // ------------------------------------------------

        const cached =
            await applicationClient.get(
                cacheKey
            );


        if (cached) {

            console.log(
                "GetApplications: Redis DB2"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );

        }


        // ------------------------------------------------
        // Filter
        // ------------------------------------------------

        const filter = {

            Status: {
                $ne: "Draft"
            }

        };


        if (status) {

            filter.Status =
                status;

        }


        if (search) {

            filter.$or = [

                {
                    "PersonalInformation.FullName": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PersonalInformation.Email": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "HouseInformation.HouseType": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PropertyInformation.City": {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }


        const applications =
            await Questionnaire
                .find(filter)
                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )
                .sort({
                    updatedAt: -1
                })
                .lean();


        const response = {

            success: true,

            count:
                applications.length,

            data:
                applications

        };


        await applicationClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetApplications ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// GET ADMIN APPLICATIONS
// GET /questionnaire/admin
// ======================================================

exports.GetAdminApplications = async (
    req,
    res
) => {

    try {

        const page =
            Math.max(
                parseInt(req.query.page) || 1,
                1
            );


        const limit =
            Math.min(
                Math.max(
                    parseInt(req.query.limit) || 10,
                    1
                ),
                100
            );


        const search =
            (req.query.search || "").trim();


        const status =
            req.query.status || "All";


        const skip =
            (page - 1) * limit;


        const cacheKey =
            `applications:admin:${page}:${limit}:${status}:${search}`;


        // ------------------------------------------------
        // Redis DB2
        // ------------------------------------------------

        const cached =
            await applicationClient.get(
                cacheKey
            );


        if (cached) {

            console.log(
                "GetAdminApplications: Redis DB2"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );

        }


        // ------------------------------------------------
        // Filter
        // ------------------------------------------------

        const filter = {

            Status: {
                $ne: "Draft"
            }

        };


        if (
            status &&
            status !== "All"
        ) {

            filter.Status =
                status;

        }


        if (search) {

            filter.$or = [

                {
                    "PersonalInformation.FullName": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PersonalInformation.Email": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "HouseInformation.HouseType": {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    "PropertyInformation.City": {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }


        const total =
            await Questionnaire.countDocuments(
                filter
            );


        const applications =
            await Questionnaire
                .find(filter)
                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )
                .sort({
                    updatedAt: -1
                })
                .skip(skip)
                .limit(limit)
                .lean();


        const response = {

            success: true,

            total,

            page,

            limit,

            pages:
                Math.ceil(
                    total / limit
                ),

            data:
                applications

        };


        await applicationClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetAdminApplications ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// REVIEW QUESTIONNAIRE
// PATCH /questionnaire/review/:id
// ======================================================

exports.ReviewQuestionnaire = async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Approved",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {

            return res.status(400).json({
                success: false,
                message: "Invalid review status."
            });

        }

        const questionnaire =
            await Questionnaire.findById(id);

        if (!questionnaire) {

            return res.status(404).json({
                success: false,
                message: "Application not found."
            });

        }

        // ==========================================
        // PAYMENT CHECK
        // ==========================================

        if (
            questionnaire.PaymentStatus !==
            "SUCCEEDED"
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "This application cannot be reviewed because the application fee has not been paid."
            });

        }


        // ==========================================
        // UPDATE APPLICATION
        // ==========================================

        questionnaire.Status = status;

        await questionnaire.save();


        return res.status(200).json({

            success: true,

            message:
                `Application ${status.toLowerCase()} successfully.`,

            data: questionnaire

        });

    } catch (error) {

        console.error(
            "ReviewQuestionnaire error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to review application.",

            error:
                error.message

        });

    }

};

// ======================================================
// UPDATE APPLICATION STATUS
// PATCH /questionnaire/status/:id
// ======================================================

exports.UpdateApplicationStatus = async (
    req,
    res
) => {

    try {

        const {
            status
        } = req.body;


        const allowedStatuses = [

            "Submitted",

            "Under Review",

            "Approved",

            "Rejected"

        ];


        if (
            !allowedStatuses.includes(
                status
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid application status."

            });

        }


        const questionnaire =
            await Questionnaire.findByIdAndUpdate(

                req.params.id,

                {
                    $set: {
                        Status: status
                    }
                },

                {
                    new: true,
                    runValidators: true
                }

            );


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Application not found."

            });

        }


        await deleteApplicationCaches();


        return res.status(200).json({

            success: true,

            message:
                `Application ${status.toLowerCase()} successfully.`,

            data:
                questionnaire

        });


    } catch (error) {

        console.error(
            "UpdateApplicationStatus ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// START REVIEW
// PATCH /questionnaire/start-review/:id
// ======================================================

exports.StartReview = async (req, res) => {
    try {
        const { id } = req.params;

        const questionnaire = await Questionnaire.findOne({
            _id: id
        });
        console.log(questionnaire)
        if (!questionnaire) {
            return res.status(404).json({
                success: false,
                message: "Questionnaire not found"
            });
        }

        // Payment must be completed before review
        if (questionnaire.PaymentStatus !== "SUCCEEDED") {
            return res.status(400).json({
                success: false,
                message: "Payment is required before the application can be reviewed.",
                paymentStatus: questionnaire.PaymentStatus || "PENDING"
            });
        }

        // Application must be submitted
        if (questionnaire.Status !== "Submitted") {
            return res.status(400).json({
                success: false,
                message: `Application cannot be reviewed because its current status is ${questionnaire.Status}.`
            });
        }

        // Start review
        questionnaire.Status = "Under Review";

        await questionnaire.save();

        return res.status(200).json({
            success: true,
            message: "Application review started successfully.",
            questionnaire
        });

    } catch (error) {
        console.error("StartReview Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to start application review.",
            error: error.message
        });
    }
};

// ======================================================
// APPROVE QUESTIONNAIRE
// PATCH /questionnaire/approve/:id
// ======================================================

exports.ApproveQuestionnaire = async (req, res) => {
    try {
        const { id } = req.params;

        const questionnaire = await Questionnaire.findOne({
            _id: id
        });

        if (!questionnaire) {
            return res.status(404).json({
                success: false,
                message: "Questionnaire not found."
            });
        }

        // Payment must be completed
        if (questionnaire.PaymentStatus !== "SUCCEEDED") {
            return res.status(400).json({
                success: false,
                message: "Application cannot be approved because payment has not been completed.",
                paymentStatus: questionnaire.PaymentStatus || "PENDING"
            });
        }

        // Application must be under review
        if (questionnaire.Status !== "Under Review") {
            return res.status(400).json({
                success: false,
                message: `Application cannot be approved because its current status is ${questionnaire.Status}.`
            });
        }

        // Get the authenticated admin/user ID
        const approvedBy = req.user?._id || req.user?.Id;

        // Approve application
        questionnaire.Status = "Approved";
        questionnaire.ApprovedAt = new Date();

        if (approvedBy) {
            questionnaire.ApprovedBy = approvedBy;
        }

        await questionnaire.save();

        await deleteApplicationCaches();

        return res.status(200).json({
            success: true,
            message: "Application approved successfully.",
            data: questionnaire
        });

    } catch (error) {
        console.error(
            "ApproveQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to approve application.",
            error: error.message
        });
    }
};

// ======================================================
// REJECT QUESTIONNAIRE
// PATCH /questionnaire/reject/:id
// ======================================================

exports.RejectQuestionnaire = async (
    req,
    res
) => {

    try {

        const {
            id
        } = req.params;


        const questionnaire =
            await Questionnaire.findOneAndUpdate(

                {
                    _id:
                        id,

                    Status:
                        "Under Review"

                },

                {
                    $set: {
                        Status: "Rejected"
                    }
                },

                {
                    new: true,
                    runValidators: true
                }

            );


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Application not found or application is not currently Under Review."

            });

        }


        await deleteApplicationCaches();


        return res.status(200).json({

            success: true,

            message:
                "Application rejected.",

            data:
                questionnaire

        });


    } catch (error) {

        console.error(
            "RejectQuestionnaire ERROR:",
            error

        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// DASHBOARD
// GET /questionnaire/dashboard
// ======================================================

exports.GetDashboard = async (
    req,
    res
) => {

    try {

        const cacheKey =
            "applications:dashboard";


        // ------------------------------------------------
        // Redis DB2
        // ------------------------------------------------

        const cached =
            await applicationClient.get(
                cacheKey
            );


        if (cached) {

            console.log(
                "GetDashboard: Redis DB2"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );

        }


        // ------------------------------------------------
        // Counts
        // ------------------------------------------------

        const total =
            await Questionnaire.countDocuments();


        const drafts =
            await Questionnaire.countDocuments({

                Status:
                    "Draft"

            });


        const submitted =
            await Questionnaire.countDocuments({

                Status:
                    "Submitted"

            });


        // ------------------------------------------------
        // Dates
        // ------------------------------------------------

        const today =
            new Date();


        const todayStart =
            new Date(

                today.getFullYear(),

                today.getMonth(),

                today.getDate()

            );


        const weekStart =
            new Date(today);


        weekStart.setDate(
            today.getDate() - 7
        );


        const monthStart =
            new Date(

                today.getFullYear(),

                today.getMonth(),

                1

            );


        // ------------------------------------------------
        // Application counts
        // ------------------------------------------------

        const todayApplications =
            await Questionnaire.countDocuments({

                createdAt: {
                    $gte:
                        todayStart
                }

            });


        const weeklyApplications =
            await Questionnaire.countDocuments({

                createdAt: {
                    $gte:
                        weekStart
                }

            });


        const monthlyApplications =
            await Questionnaire.countDocuments({

                createdAt: {
                    $gte:
                        monthStart
                }

            });


        // ------------------------------------------------
        // Average budget
        // ------------------------------------------------

        const budget =
            await Questionnaire.aggregate([

                {
                    $match: {

                        Status:
                            "Submitted"

                    }

                },

                {
                    $group: {

                        _id:
                            null,

                        averageBudget: {

                            $avg:
                                "$HouseInformation.Budget"

                        }

                    }

                }

            ]);


        // ------------------------------------------------
        // Recent applications
        // ------------------------------------------------

        const recent =
            await Questionnaire
                .find({

                    Status:
                        "Submitted"

                })
                .sort({

                    createdAt:
                        -1

                })
                .limit(10)
                .select(
                    "PersonalInformation HouseInformation PropertyInformation Status createdAt"
                )
                .lean();


        // ------------------------------------------------
        // Response
        // ------------------------------------------------

        const response = {

            success: true,

            cards: {

                total,

                drafts,

                submitted,

                todayApplications,

                weeklyApplications,

                monthlyApplications,

                averageBudget:
                    budget.length
                        ? budget[0].averageBudget
                        : 0

            },

            recent

        };


        // ------------------------------------------------
        // Cache dashboard
        // ------------------------------------------------

        await applicationClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: CACHE_TTL
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetDashboard ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};


// ======================================================
// EXPORT QUESTIONNAIRE PDF
// GET /questionnaire/export/pdf/:id
// ======================================================

exports.ExportQuestionnairePDF = async (
    req,
    res
) => {

    try {

        const questionnaire =
            await Questionnaire.findById(
                req.params.id
            );


        if (!questionnaire) {

            return res.status(404).json({

                success: false,

                message:
                    "Questionnaire not found."

            });

        }


        const doc =
            new PDFDocument({

                margin:
                    50,

                size:
                    "A4"

            });


        res.setHeader(
            "Content-Type",
            "application/pdf"
        );


        res.setHeader(
            "Content-Disposition",
            `attachment; filename=Questionnaire-${questionnaire._id}.pdf`
        );


        doc.pipe(res);


        // ------------------------------------------------
        // Header
        // ------------------------------------------------

        doc
            .fontSize(22)
            .text(
                "HOUSE & HOME",
                {
                    align:
                        "center"
                }
            );


        doc.moveDown();


        doc
            .fontSize(18)
            .text(
                "House Design Questionnaire",
                {
                    align:
                        "center"
                }
            );


        doc.moveDown(2);


        // ------------------------------------------------
        // Helpers
        // ------------------------------------------------

        function section(title) {

            doc
                .fontSize(16)
                .text(title);

            doc.moveDown(0.5);

            doc.fontSize(11);

        }


        function value(label, value) {

            if (
                value === undefined ||
                value === null ||
                value === ""
            ) {

                value =
                    "N/A";

            }


            doc.text(
                `${label}: ${value}`
            );

        }


        // ------------------------------------------------
        // PERSONAL
        // ------------------------------------------------

        section(
            "Customer Information"
        );


        value(
            "Full Name",
            questionnaire
                .PersonalInformation
                ?.FullName
        );


        value(
            "Email",
            questionnaire
                .PersonalInformation
                ?.Email
        );


        value(
            "Phone",
            questionnaire
                .PersonalInformation
                ?.PhoneNumber
        );


        doc.moveDown();


        // ------------------------------------------------
        // PROPERTY
        // ------------------------------------------------

        section(
            "Property Information"
        );


        value(
            "Province",
            questionnaire
                .PropertyInformation
                ?.Province
        );


        value(
            "City",
            questionnaire
                .PropertyInformation
                ?.City
        );


        value(
            "Suburb",
            questionnaire
                .PropertyInformation
                ?.Suburb
        );


        value(
            "Owns Land",
            questionnaire
                .PropertyInformation
                ?.OwnsLand
                ? "Yes"
                : "No"
        );


        value(
            "Plot Width",
            questionnaire
                .PropertyInformation
                ?.PlotWidth
        );


        value(
            "Plot Length",
            questionnaire
                .PropertyInformation
                ?.PlotLength
        );


        doc.moveDown();


        // ------------------------------------------------
        // HOUSE
        // ------------------------------------------------

        section(
            "House Information"
        );


        value(
            "House Type",
            questionnaire
                .HouseInformation
                ?.HouseType
        );


        value(
            "Architectural Style",
            questionnaire
                .HouseInformation
                ?.ArchitecturalStyle
        );


        value(
            "Floors",
            questionnaire
                .HouseInformation
                ?.Floors
        );


        value(
            "Budget",
            questionnaire
                .HouseInformation
                ?.Budget
                ? `R ${Number(
                    questionnaire
                        .HouseInformation
                        .Budget
                ).toLocaleString()}`
                : "N/A"
        );


        value(
            "Future Expansion",
            questionnaire
                .HouseInformation
                ?.FutureExpansion
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // FAMILY
        // ------------------------------------------------

        section(
            "Family"
        );


        value(
            "Adults",
            questionnaire
                .FamilyInformation
                ?.Adults
        );


        value(
            "Children",
            questionnaire
                .FamilyInformation
                ?.Children
        );


        value(
            "Pets",
            questionnaire
                .FamilyInformation
                ?.Pets
        );


        doc.moveDown();


        // ------------------------------------------------
        // ROOMS
        // ------------------------------------------------

        section(
            "Rooms"
        );


        value(
            "Bedrooms",
            questionnaire
                .Rooms
                ?.Bedrooms
        );


        value(
            "Bathrooms",
            questionnaire
                .Rooms
                ?.Bathrooms
        );


        value(
            "Ensuite Bathrooms",
            questionnaire
                .Rooms
                ?.EnsuiteBathrooms
        );


        value(
            "Living Rooms",
            questionnaire
                .Rooms
                ?.LivingRooms
        );


        value(
            "Dining Rooms",
            questionnaire
                .Rooms
                ?.DiningRooms
        );


        value(
            "Study",
            questionnaire
                .Rooms
                ?.Study
                ? "Yes"
                : "No"
        );


        value(
            "Laundry",
            questionnaire
                .Rooms
                ?.Laundry
                ? "Yes"
                : "No"
        );


        value(
            "Gym",
            questionnaire
                .Rooms
                ?.Gym
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // KITCHEN
        // ------------------------------------------------

        section(
            "Kitchen"
        );


        value(
            "Type",
            questionnaire
                .Kitchen
                ?.Type
        );


        value(
            "Pantry",
            questionnaire
                .Kitchen
                ?.Pantry
                ? "Yes"
                : "No"
        );


        value(
            "Scullery",
            questionnaire
                .Kitchen
                ?.Scullery
                ? "Yes"
                : "No"
        );


        value(
            "Island Kitchen",
            questionnaire
                .Kitchen
                ?.IslandKitchen
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // OUTDOOR
        // ------------------------------------------------

        section(
            "Outdoor Features"
        );


        value(
            "Swimming Pool",
            questionnaire
                .OutdoorFeatures
                ?.SwimmingPool
                ? "Yes"
                : "No"
        );


        value(
            "Patio",
            questionnaire
                .OutdoorFeatures
                ?.Patio
                ? "Yes"
                : "No"
        );


        value(
            "Braai Area",
            questionnaire
                .OutdoorFeatures
                ?.BraaiArea
                ? "Yes"
                : "No"
        );


        value(
            "Garden",
            questionnaire
                .OutdoorFeatures
                ?.Garden
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // SUSTAINABILITY
        // ------------------------------------------------

        section(
            "Sustainability"
        );


        value(
            "Solar Panels",
            questionnaire
                .Sustainability
                ?.SolarPanels
                ? "Yes"
                : "No"
        );


        value(
            "Backup Battery",
            questionnaire
                .Sustainability
                ?.BackupBattery
                ? "Yes"
                : "No"
        );


        value(
            "Rainwater Harvesting",
            questionnaire
                .Sustainability
                ?.RainwaterHarvesting
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // SECURITY
        // ------------------------------------------------

        section(
            "Security"
        );


        value(
            "Alarm",
            questionnaire
                .Security
                ?.Alarm
                ? "Yes"
                : "No"
        );


        value(
            "CCTV",
            questionnaire
                .Security
                ?.CCTV
                ? "Yes"
                : "No"
        );


        value(
            "Electric Fence",
            questionnaire
                .Security
                ?.ElectricFence
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // SMART HOME
        // ------------------------------------------------

        section(
            "Smart Home"
        );


        value(
            "Smart Lighting",
            questionnaire
                .SmartHome
                ?.SmartLighting
                ? "Yes"
                : "No"
        );


        value(
            "Voice Control",
            questionnaire
                .SmartHome
                ?.VoiceControl
                ? "Yes"
                : "No"
        );


        value(
            "Smart Security",
            questionnaire
                .SmartHome
                ?.SmartSecurity
                ? "Yes"
                : "No"
        );


        doc.moveDown();


        // ------------------------------------------------
        // ADDITIONAL REQUIREMENTS
        // ------------------------------------------------

        section(
            "Additional Requirements"
        );


        value(
            "Description",
            questionnaire
                .AdditionalRequirements
                ?.Description
        );


        doc.moveDown(2);


        // ------------------------------------------------
        // STATUS
        // ------------------------------------------------

        value(
            "Status",
            questionnaire.Status
        );


        value(
            "Submitted",
            questionnaire.SubmittedAt
                ? new Date(
                    questionnaire.SubmittedAt
                ).toLocaleDateString()
                : "N/A"
        );


        // ------------------------------------------------
        // Finish PDF
        // ------------------------------------------------

        doc.end();


    } catch (error) {

        console.error(
            "ExportQuestionnairePDF ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

};
