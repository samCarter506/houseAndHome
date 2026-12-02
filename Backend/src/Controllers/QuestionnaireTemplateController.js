const QuestionnaireTemplate = require("../db_schema/QuestionnaireTemplateSchema");

const {
    questionnaireClient
} = require("../middleware/RedisServer");


// ======================================================
// REDIS DB 1
// QUESTIONNAIRE TEMPLATES
// ======================================================


// ======================================================
// GET ALL TEMPLATES
// GET /api/questionnaire/templates
// ======================================================

exports.GetTemplates = async (req, res) => {

    try {

        const cacheKey = "questionnaire:templates:all";

        const cachedTemplates =
            await questionnaireClient.get(cacheKey);


        if (cachedTemplates) {

            console.log(
                "Templates: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedTemplates)
            );

        }


        const templates =
            await QuestionnaireTemplate
                .find()
                .sort({
                    createdAt: -1
                });


        const response = {

            success: true,

            count: templates.length,

            data: templates

        };


        await questionnaireClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        console.log(
            "Templates: From MongoDB"
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetTemplates ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// GET SINGLE TEMPLATE
// GET /api/questionnaire/templates/:id
// ======================================================

exports.GetTemplate = async (req, res) => {

    try {

        const { id } = req.params;

        const cacheKey =
            `questionnaire:template:${id}`;


        const cachedTemplate =
            await questionnaireClient.get(cacheKey);


        if (cachedTemplate) {

            console.log(
                "Template: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedTemplate)
            );

        }


        const template =
            await QuestionnaireTemplate.findById(id);


        if (!template) {

            return res.status(404).json({

                success: false,

                message: "Template not found."

            });

        }


        const response = {

            success: true,

            data: template

        };


        await questionnaireClient.set(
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
            "GetTemplate ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// CREATE TEMPLATE
// POST /api/questionnaire/templates
// ======================================================

exports.CreateTemplate = async (req, res) => {

    try {

        const template =
            await QuestionnaireTemplate.create(
                req.body
            );


        // Invalidate template list
        await questionnaireClient.del(
            "questionnaire:templates:all"
        );


        // Invalidate active template cache
        await questionnaireClient.del(
            "questionnaire:template:active"
        );


        return res.status(201).json({

            success: true,

            message:
                "Questionnaire template created successfully.",

            data: template

        });


    } catch (error) {

        console.error(
            "CreateTemplate ERROR:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// UPDATE TEMPLATE
// PUT /api/questionnaire/templates/:id
// ======================================================

exports.UpdateTemplate = async (req, res) => {

    try {

        const { id } = req.params;


        const template =
            await QuestionnaireTemplate.findByIdAndUpdate(

                id,

                req.body,

                {
                    new: true,
                    runValidators: true
                }

            );


        if (!template) {

            return res.status(404).json({

                success: false,

                message: "Template not found."

            });

        }


        // Invalidate list cache
        await questionnaireClient.del(
            "questionnaire:templates:all"
        );


        // Invalidate specific template
        await questionnaireClient.del(
            `questionnaire:template:${id}`
        );


        // Active template may have changed
        await questionnaireClient.del(
            "questionnaire:template:active"
        );


        return res.status(200).json({

            success: true,

            message:
                "Questionnaire template updated successfully.",

            data: template

        });


    } catch (error) {

        console.error(
            "UpdateTemplate ERROR:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// DELETE TEMPLATE
// DELETE /api/questionnaire/templates/:id
// ======================================================

exports.DeleteTemplate = async (req, res) => {

    try {

        const { id } = req.params;


        const template =
            await QuestionnaireTemplate.findByIdAndDelete(
                id
            );


        if (!template) {

            return res.status(404).json({

                success: false,

                message: "Template not found."

            });

        }


        // Invalidate caches
        await questionnaireClient.del(
            "questionnaire:templates:all"
        );

        await questionnaireClient.del(
            `questionnaire:template:${id}`
        );

        await questionnaireClient.del(
            "questionnaire:template:active"
        );


        // Also remove sections/questions belonging
        // to this template from Redis.
        //
        // MongoDB records are NOT deleted here.
        // This only clears the cache.


        return res.status(200).json({

            success: true,

            message:
                "Template deleted successfully."

        });


    } catch (error) {

        console.error(
            "DeleteTemplate ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// GET ACTIVE TEMPLATE
// GET /api/questionnaire/templates/active
// ======================================================

exports.GetActiveTemplate = async (req, res) => {

    try {

        const cacheKey =
            "questionnaire:template:active";


        const cachedTemplate =
            await questionnaireClient.get(cacheKey);


        if (cachedTemplate) {

            console.log(
                "Active Template: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedTemplate)
            );

        }


        const template =
            await QuestionnaireTemplate
                .findOne({
                    Active: true
                })
                .sort({
                    Version: -1
                });


        if (!template) {

            return res.status(404).json({

                success: false,

                message:
                    "No active questionnaire template found."

            });

        }


        const response = {

            success: true,

            data: template

        };


        await questionnaireClient.set(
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
            "GetActiveTemplate ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
