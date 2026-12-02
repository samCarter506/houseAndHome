const Questionnaire = require("../db_schema/application");
const HousePlan = require("../db_schema/housePlan");
const crypto = require("crypto");
const cloudinary = require("../middleware/Cloudinary");

const { housePlanClient } = require("../middleware/RedisServer");


// ======================================================
// REDIS HELPERS
// REDIS DB 3 = HOUSE PLANS
// ======================================================

const deleteHousePlanCaches = async (housePlanId = null) => {
    try {

        // All house plans
        await housePlanClient.del(
            "houseplans:all"
        );

        // Processing house plans
        await housePlanClient.del(
            "houseplans:processing"
        );

        // Completed house plans
        await housePlanClient.del(
            "houseplans:completed"
        );

        // Individual house plan
        if (housePlanId) {

            await housePlanClient.del(
                `houseplan:${housePlanId}`
            );
        }

        console.log(
            "HousePlan Redis DB3 cache cleared."
        );

    } catch (error) {

        console.error(
            "deleteHousePlanCaches ERROR:",
            error
        );
    }
};


// ======================================================
// APPROVE APPLICATION + CREATE HOUSE PLAN
//
// PUT /api/houseplan/approve/:id
//
// NEW WORKFLOW:
//
// Questionnaire
//      ↓
// Admin approves
//      ↓
// Questionnaire.Status = Approved
//      ↓
// HousePlan is automatically created
//      ↓
// HousePlan.Status = Processing
//
// The admin does NOT need to manually start the
// house-plan process anymore.
// ======================================================

exports.ApproveQuestionnaire = async (req, res) => {

    try {

        const questionnaireId =
            req.params.id;

        // --------------------------------------------------
        // VALIDATION
        // --------------------------------------------------

        if (!questionnaireId) {

            return res.status(400).json({
                success: false,
                message:
                    "Questionnaire ID is required."
            });
        }


        // --------------------------------------------------
        // FIND QUESTIONNAIRE
        // --------------------------------------------------

        const questionnaire =
            await Questionnaire.findById(
                questionnaireId
            );

        if (!questionnaire) {

            return res.status(404).json({
                success: false,
                message:
                    "Questionnaire not found."
            });
        }


        // --------------------------------------------------
        // PAYMENT CHECK
        // --------------------------------------------------

        if (
            questionnaire.PaymentStatus !==
            "SUCCEEDED"
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Application payment must be completed before approval.",
                paymentStatus:
                    questionnaire.PaymentStatus ||
                    "PENDING"
            });
        }


        // --------------------------------------------------
        // CHECK IF HOUSE PLAN ALREADY EXISTS
        // --------------------------------------------------

        const existingHousePlan =
            await HousePlan.findOne({
                QuestionnaireId:
                    questionnaire._id
            });

        if (existingHousePlan) {

            return res.status(200).json({

                success: true,

                existing: true,

                message:
                    "This application has already been approved and a house plan already exists.",

                questionnaire,

                housePlan:
                    existingHousePlan
            });
        }


        // --------------------------------------------------
        // APPROVE QUESTIONNAIRE
        // --------------------------------------------------

        questionnaire.Status =
            "Approved";

        await questionnaire.save();


        // --------------------------------------------------
        // CREATE HOUSE PLAN
        // --------------------------------------------------

        const housePlan =
            await HousePlan.create({

                QuestionnaireId:
                    questionnaire._id,

                UserId:
                    questionnaire.UserId,

                Status:
                    "Processing",

                DesignUrl:
                    null,

                DesignPublicId:
                    null,

                ArchitectNotes:
                    "",

                UploadedAt:
                    null,

                UploadedBy:
                    null
            });


        // --------------------------------------------------
        // CLEAR HOUSE PLAN CACHE
        // --------------------------------------------------

        await deleteHousePlanCaches(
            housePlan._id.toString()
        );


        // --------------------------------------------------
        // RESPONSE
        // --------------------------------------------------

        return res.status(201).json({

            success: true,

            message:
                "Application approved and house plan created successfully.",

            questionnaire,

            housePlan
        });


    } catch (error) {

        console.error(
            "ApproveQuestionnaire ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to approve application and create house plan.",

            error:
                error.message
        });
    }
};


// ======================================================
// GET PROCESSING HOUSE PLANS
//
// GET /api/houseplan/processing
//
// These are house plans currently being worked on
// by the architect/designer.
// ======================================================

exports.GetProcessingHousePlans = async (
    req,
    res
) => {

    try {

        const cacheKey =
            "houseplans:processing";


        // --------------------------------------------------
        // REDIS
        // --------------------------------------------------

        const cached =
            await housePlanClient.get(
                cacheKey
            );

        if (cached) {

            console.log(
                "Processing House Plans: From Redis DB3"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );
        }


        // --------------------------------------------------
        // MONGODB
        // --------------------------------------------------

        const plans =
            await HousePlan.find({
                Status: "Processing"
            })

                .populate(
                    "QuestionnaireId"
                )

                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )

                .sort({
                    createdAt: -1
                })

                .lean();


        const response = {

            success: true,

            count:
                plans.length,

            data:
                plans
        };


        // --------------------------------------------------
        // CACHE
        // --------------------------------------------------

        await housePlanClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetProcessingHousePlans ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to retrieve processing house plans.",

            error:
                error.message
        });
    }
};


// GET HOUSE PLAN BY QUESTIONNAIRE
//
// GET /api/houseplan/questionnaire/:id
// ======================================================

/**
 * Return an attachment URL for the authenticated plan owner.
 * GET /api/houseplan/:id/download
 */
exports.GetClientDownload = async (req, res) => {
    try {
        const plan = await HousePlan.findById(req.params.id).lean();

        if (!plan) {
            return res.status(404).json({
                success: false,
                message: "House plan not found."
            });
        }

        const ownerId = plan.UserId?._id
            ? plan.UserId._id.toString()
            : plan.UserId?.toString();
        const requesterId = req.user?.id?.toString();
        const roles = Array.isArray(req.user?.UserRole) ? req.user.UserRole : [];
        const isAdmin = roles.some(role =>
            ["Admin", "Administrator"].includes(String(role))
        );

        if (!isAdmin && ownerId !== requesterId) {
            return res.status(403).json({
                success: false,
                message: "You are not authorised to download this house plan."
            });
        }

        if (plan.Status !== "Completed") {
            return res.status(409).json({
                success: false,
                message: "This house plan is not ready for download yet."
            });
        }

        const fileUrl = plan.DesignFile?.FileUrl || plan.DesignUrl;

        if (!fileUrl) {
            return res.status(404).json({
                success: false,
                message: "The completed house plan does not have an attached design file."
            });
        }

        const downloadUrl = fileUrl.includes("/upload/")
            ? fileUrl.replace("/upload/", "/upload/fl_attachment/")
            : fileUrl;

        return res.status(200).json({
            success: true,
            downloadUrl,
            fileName: plan.DesignFile?.OriginalName || "HouseAndHome-House-Plan"
        });
    } catch (error) {
        console.error("GetClientDownload error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to prepare the house-plan download."
        });
    }
};


exports.Get = async (
    req,
    res
) => {

    try {

        const questionnaireId =
            req.params.id;

        const cacheKey =
            `houseplan:questionnaire:${questionnaireId}`;


        // --------------------------------------------------
        // REDIS
        // --------------------------------------------------

        const cached =
            await housePlanClient.get(
                cacheKey
            );

        if (cached) {

            console.log(
                "HousePlan: From Redis DB3"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );
        }


        // --------------------------------------------------
        // MONGODB
        // --------------------------------------------------

        const plan =
            await HousePlan.findOne({

                QuestionnaireId:
                    questionnaireId

            })

                .populate(
                    "QuestionnaireId"
                )

                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )

                .lean();


        if (!plan) {

            return res.status(404).json({

                success: false,

                message:
                    "House plan not found."
            });
        }


        const response = {

            success: true,

            data:
                plan
        };


        // --------------------------------------------------
        // CACHE
        // --------------------------------------------------

        await housePlanClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "Get House Plan ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to retrieve house plan.",

            error:
                error.message
        });
    }
};


// ======================================================
// GET HOUSE PLAN BY ID
//
// GET /api/houseplan/:id
// ======================================================

exports.GetById = async (
    req,
    res
) => {

    try {

        const housePlanId =
            req.params.id;


        const cacheKey =
            `houseplan:${housePlanId}`;


        // --------------------------------------------------
        // REDIS
        // --------------------------------------------------

        const cached =
            await housePlanClient.get(
                cacheKey
            );

        if (cached) {

            console.log(
                "HousePlan By ID: From Redis DB3"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );
        }


        // --------------------------------------------------
        // MONGODB
        // --------------------------------------------------

        const plan =
            await HousePlan.findById(
                housePlanId
            )

                .populate(
                    "QuestionnaireId"
                )

                .populate(
                    "UserId",
                    "UserID FirstName LastName Email"
                )

                .lean();


        if (!plan) {

            return res.status(404).json({

                success: false,

                message:
                    "House plan not found."
            });
        }


        const response = {

            success: true,

            data:
                plan
        };


        // --------------------------------------------------
        // CACHE
        // --------------------------------------------------

        await housePlanClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetById House Plan ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to retrieve house plan.",

            error:
                error.message
        });
    }
};


// ======================================================
// GET COMPLETED HOUSE PLANS
//
// GET /api/houseplan/completed
// ======================================================

exports.GetCompletedHousePlans = async (
    req,
    res
) => {

    try {

        const cacheKey =
            "houseplans:completed";


        // --------------------------------------------------
        // REDIS
        // --------------------------------------------------

        const cached =
            await housePlanClient.get(
                cacheKey
            );

        if (cached) {

            console.log(
                "Completed House Plans: From Redis DB3"
            );

            return res.status(200).json(
                JSON.parse(cached)
            );
        }


        // --------------------------------------------------
        // MONGODB
        // --------------------------------------------------

        const plans =
            await HousePlan.find({

                Status:
                    "Completed"

            })

                .populate(
                    "QuestionnaireId"
                )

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
                plans.length,

            data:
                plans
        };


        // --------------------------------------------------
        // CACHE
        // --------------------------------------------------

        await housePlanClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetCompletedHousePlans ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to retrieve completed house plans.",

            error:
                error.message
        });
    }
};


// ======================================================
// GET ALL HOUSE PLANS
//
// GET /api/houseplan
//
// THIS IS THE MAIN ENDPOINT FOR THE ADMIN
// HOUSE PLANS PAGE.
// ======================================================




exports.GetAll = async (req, res) => {
    try {
        // =====================================================
        // 1. GET QUESTIONNAIRES FIRST
        // Only include PROCESSING or SUCCEEDED payments.
        // Do not require the questionnaire to be Approved.
        // =====================================================

        const questionnaires = await Questionnaire.find({
            PaymentStatus: {
                $in: ["PROCESSING", "SUCCEEDED"]
            }
        })
            .populate(
                "UserId",
                "UserID FirstName LastName Email"
            )
            .sort({ SubmittedAt: -1 })
            .lean();

        console.log(
            "Eligible questionnaires:",
            questionnaires.length
        );

        if (!questionnaires.length) {
            const response = {
                success: true,
                count: 0,
                data: []
            };

            return res.status(200).json(response);
        }

        // =====================================================
        // 2. GET THE MATCHING HOUSE PLANS
        // =====================================================

        const questionnaireIds = questionnaires.map(
            questionnaire => questionnaire._id
        );

        const housePlans = await HousePlan.find({
            QuestionnaireId: {
                $in: questionnaireIds
            }
        })
            .populate(
                "UserId",
                "UserID FirstName LastName Email"
            )
            .lean();

        // =====================================================
        // 3. INDEX HOUSE PLANS BY QUESTIONNAIRE ID
        // =====================================================

        const housePlanMap = new Map();

        housePlans.forEach(plan => {
            housePlanMap.set(
                String(plan.QuestionnaireId),
                plan
            );
        });

        // =====================================================
        // 4. COMBINE QUESTIONNAIRE + HOUSE PLAN
        // Every eligible questionnaire is returned,
        // whether a HousePlan exists or not.
        // =====================================================

        const data = questionnaires.map(questionnaire => {
            const questionnaireId =
                String(questionnaire._id);

            const housePlan =
                housePlanMap.get(questionnaireId) || null;

            const answers =
                questionnaire.Answers || {};

            const user =
                housePlan?.UserId ||
                questionnaire.UserId ||
                {};

            const designFile =
                housePlan?.DesignFile || {};

            return {
                // Existing HousePlan fields, if available
                ...(housePlan || {}),

                // HousePlan information
                HousePlanId: housePlan?._id || null,

                Status:
                    housePlan?.Status || "Not Started",

                DesignFile: {
                    FileName: designFile.FileName || null,
                    OriginalName: designFile.OriginalName || null,
                    FileUrl: designFile.FileUrl || null,
                    PublicId: designFile.PublicId || null,
                    MimeType: designFile.MimeType || null,
                    FileSize: designFile.FileSize ?? null,
                    ResourceType: designFile.ResourceType || null
                },

                DesignUrl:
                    designFile.FileUrl || null,

                ArchitectNotes:
                    housePlan?.ArchitectNotes || "",

                // Questionnaire information
                QuestionnaireId: questionnaire,

                QuestionnaireStatus:
                    questionnaire.Status,

                PaymentStatus:
                    questionnaire.PaymentStatus,

                SubmittedAt:
                    questionnaire.SubmittedAt,

                // Applicant information
                ApplicantName:
                    answers["PersonalInformation.FullName"] ||
                    [
                        user.FirstName,
                        user.LastName
                    ].filter(Boolean).join(" ") ||
                    "N/A",

                ApplicantEmail:
                    answers["PersonalInformation.Email"] ||
                    user.Email ||
                    "N/A",

                PhoneNumber:
                    answers["PersonalInformation.PhoneNumber"] ||
                    "N/A",

                HouseType:
                    answers["HouseInformation.HouseType"] ||
                    "N/A",

                ArchitecturalStyle:
                    answers["HouseInformation.ArchitecturalStyle"] ||
                    "N/A",

                Bedrooms:
                    answers["Rooms.Bedrooms"] ?? 0,

                Budget:
                    answers["HouseInformation.Budget"] ?? 0,

                PropertyCity:
                    answers["PropertyInformation.City"] ||
                    "N/A",

                PropertyProvince:
                    answers["PropertyInformation.Province"] ||
                    "N/A"
            };
        });

        // =====================================================
        // 5. RETURN RESPONSE
        // =====================================================

        console.log(
            "HousePlan page records returned:",
            data.length
        );

        return res.status(200).json({
            success: true,
            count: data.length,
            data
        });

    } catch (error) {
        console.error(
            "GetAll HousePlans ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve house plans.",
            error: error.message
        });
    }
};



// ======================================================
// DELETE HOUSE PLAN
//
// DELETE /api/houseplan/:id
// ======================================================

exports.Delete = async (
    req,
    res
) => {

    try {

        const housePlanId =
            req.params.id;


        const plan =
            await HousePlan.findByIdAndDelete(
                housePlanId
            );


        if (!plan) {

            return res.status(404).json({

                success: false,

                message:
                    "House plan not found."
            });
        }


        // --------------------------------------------------
        // CLEAR CACHE
        // --------------------------------------------------

        await deleteHousePlanCaches(
            plan._id.toString()
        );


        return res.status(200).json({

            success: true,

            message:
                "House plan deleted successfully."
        });


    } catch (error) {

        console.error(
            "Delete House Plan ERROR:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to delete house plan.",

            error:
                error.message
        });
    }
};


// ======================================================
// GENERATE CLOUDINARY UPLOAD SIGNATURE
// POST /api/houseplan/:id/upload-signature
// ======================================================

exports.GetUploadSignature = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid house plan ID."
            });
        }

        const housePlan = await HousePlan.findById(id);

        if (!housePlan) {
            return res.status(404).json({
                success: false,
                message: "House plan not found."
            });
        }

        if (housePlan.Status !== "Processing") {
            return res.status(400).json({
                success: false,
                message: "Only processing house plans can receive a design."
            });
        }

        if (
            !process.env.CLOUDINARY_CLOUD_NAME ||
            !process.env.CLOUDINARY_API_KEY ||
            !process.env.CLOUDINARY_API_SECRET
        ) {
            throw new Error("Cloudinary environment variables are missing.");
        }

        const timestamp = Math.floor(Date.now() / 1000);
        const folder = "house-and-home/house-plans";

        // Unique ID prevents accidental overwriting of another upload.
        const publicId =
            `houseplan-${housePlan._id}-${crypto.randomBytes(8).toString("hex")}`;

        const signatureParams = {
            timestamp,
            folder,
            public_id: publicId
        };

        const signature = cloudinary.utils.api_sign_request(
            signatureParams,
            process.env.CLOUDINARY_API_SECRET
        );

        return res.status(200).json({
            success: true,
            data: {
                cloudName: process.env.CLOUDINARY_CLOUD_NAME,
                apiKey: process.env.CLOUDINARY_API_KEY,
                timestamp,
                folder,
                publicId,
                signature,
                resourceType: "auto"
            }
        });

    } catch (error) {
        console.error("GetUploadSignature ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate Cloudinary upload signature."
        });
    }
};


// ======================================================
// SAVE AND VERIFY CLOUDINARY HOUSE PLAN UPLOAD
// PUT /api/houseplan/:id/upload
// ======================================================

exports.UploadDesign = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            publicId,
            resourceType,
            originalName
        } = req.body;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid house plan ID."
            });
        }

        if (!publicId || !resourceType) {
            return res.status(400).json({
                success: false,
                message: "Cloudinary upload information is required."
            });
        }

        if (!["image", "raw"].includes(resourceType)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Cloudinary resource type."
            });
        }

        const housePlan = await HousePlan.findById(id);

        if (!housePlan) {
            return res.status(404).json({
                success: false,
                message: "House plan not found."
            });
        }

        if (housePlan.Status !== "Processing") {
            return res.status(400).json({
                success: false,
                message: "This house plan is not currently being processed."
            });
        }

        // Only accept assets belonging to this house plan.
        const expectedPrefix =
            `houseplan-${housePlan._id}-`;

        const uploadedPublicId = publicId.split("/").pop();

        if (!uploadedPublicId.startsWith(expectedPrefix)) {
            return res.status(403).json({
                success: false,
                message: "The uploaded file does not belong to this house plan."
            });
        }

        // Verify the asset directly against Cloudinary.
        const asset = await cloudinary.api.resource(
            publicId,
            {
                resource_type: resourceType
            }
        );

        if (
            !asset ||
            !asset.secure_url ||
            asset.public_id !== publicId
        ) {
            return res.status(400).json({
                success: false,
                message: "Cloudinary could not verify the uploaded file."
            });
        }

        const allowedFormats = [
            "pdf",
            "jpg",
            "jpeg",
            "png",
            "webp"
        ];

        if (!allowedFormats.includes(
            String(asset.format || "").toLowerCase()
        )) {
            return res.status(400).json({
                success: false,
                message: "Unsupported file format."
            });
        }

        const MAX_FILE_SIZE = 25 * 1024 * 1024;

        if (!asset.bytes || asset.bytes > MAX_FILE_SIZE) {
            return res.status(400).json({
                success: false,
                message: "File must not exceed 25MB."
            });
        }

        const safeOriginalName =
            String(originalName || "house-plan-design")
                .replace(/[\\/:*?"<>|]/g, "_")
                .slice(0, 255);

        const mimeTypes = {
            pdf: "application/pdf",
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            png: "image/png",
            webp: "image/webp"
        };

        // Save the Cloudinary file metadata.
        housePlan.DesignFile = {
            FileName: safeOriginalName,
            FileSize: asset.bytes,
            FileUrl: asset.secure_url,
            MimeType: mimeTypes[asset.format.toLowerCase()],
            OriginalName: safeOriginalName,
            PublicId: asset.public_id,
            ResourceType: asset.resource_type
        };

        // Retain compatibility with existing frontend fields.
        housePlan.DesignUrl = asset.secure_url;
        housePlan.DesignPublicId = asset.public_id;

        housePlan.UploadedAt = new Date();

        housePlan.UploadedBy =
            req.user?.id ||
            req.user?._id ||
            req.user?.Id ||
            null;

        housePlan.Status = "Completed";

        await housePlan.save();

        // Clear all house-plan caches.
        await deleteHousePlanCaches(
            housePlan._id.toString()
        );

        // Clear the questionnaire-specific cache too.
        if (housePlan.QuestionnaireId) {
            await housePlanClient.del(
                `houseplan:questionnaire:${housePlan.QuestionnaireId}`
            );
        }

        return res.status(200).json({
            success: true,
            message: "House-plan design uploaded successfully.",
            data: housePlan
        });

    } catch (error) {
    console.error("HOUSE PLAN UPLOAD ERROR:", {
        message: error.message,
        http_code: error.http_code,
        name: error.name,
        stack: error.stack,
        response: error.response?.data
    });

    return res.status(500).json({
        success: false,
        message: "Failed to upload house-plan design.",
        error: error.message
    });
}
};
