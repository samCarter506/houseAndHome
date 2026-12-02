const QuestionnaireSection =
    require("../db_schema/QuestionnaireSectionSchema");

const {
    questionnaireClient
} = require("../middleware/RedisServer");


// ======================================================
// REDIS DB 1
// QUESTIONNAIRE SECTIONS
// ======================================================


// ======================================================
// GET SECTIONS BY TEMPLATE
// GET /api/questionnaire/sections/template/:templateId
// ======================================================

exports.GetSections = async (req, res) => {

    try {

        const { templateId } = req.params;


        if (!templateId) {

            return res.status(400).json({

                success: false,

                message:
                    "Template ID is required."

            });

        }


        const cacheKey =
            `questionnaire:sections:template:${templateId}`;


        const cachedSections =
            await questionnaireClient.get(cacheKey);


        if (cachedSections) {

            console.log(
                "Sections: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedSections)
            );

        }


        const sections =
            await QuestionnaireSection
                .find({
                    TemplateId: templateId
                })
                .sort({
                    Order: 1
                });


        const response = {

            success: true,

            count: sections.length,

            data: sections

        };


        await questionnaireClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        console.log(
            "Sections: From MongoDB"
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetSections ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// GET SINGLE SECTION
// GET /api/questionnaire/sections/:id
// ======================================================

exports.GetSection = async (req, res) => {

    try {

        const { id } = req.params;


        const cacheKey =
            `questionnaire:section:${id}`;


        const cachedSection =
            await questionnaireClient.get(cacheKey);


        if (cachedSection) {

            console.log(
                "Section: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedSection)
            );

        }


        const section =
            await QuestionnaireSection.findById(id);


        if (!section) {

            return res.status(404).json({

                success: false,

                message:
                    "Section not found."

            });

        }


        const response = {

            success: true,

            data: section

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
            "GetSection ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// CREATE SECTION
// POST /api/questionnaire/sections
// ======================================================

exports.CreateSection = async (req, res) => {

    try {

        const section =
            await QuestionnaireSection.create(
                req.body
            );


        // Invalidate sections for this template
        if (section.TemplateId) {

            await questionnaireClient.del(
                `questionnaire:sections:template:${section.TemplateId}`
            );

        }


        return res.status(201).json({

            success: true,

            message:
                "Section created successfully.",

            data: section

        });


    } catch (error) {

        console.error(
            "CreateSection ERROR:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// UPDATE SECTION
// PUT /api/questionnaire/sections/:id
// ======================================================

exports.UpdateSection = async (req, res) => {

    try {

        const { id } = req.params;


        const oldSection =
            await QuestionnaireSection.findById(id);


        if (!oldSection) {

            return res.status(404).json({

                success: false,

                message:
                    "Section not found."

            });

        }


        const section =
            await QuestionnaireSection.findByIdAndUpdate(

                id,

                req.body,

                {
                    new: true,
                    runValidators: true
                }

            );


        // Remove specific section cache
        await questionnaireClient.del(
            `questionnaire:section:${id}`
        );


        // Remove old template section cache
        if (oldSection.TemplateId) {

            await questionnaireClient.del(
                `questionnaire:sections:template:${oldSection.TemplateId}`
            );

        }


        // Remove new template cache too
        if (
            section.TemplateId &&
            section.TemplateId.toString() !==
            oldSection.TemplateId?.toString()
        ) {

            await questionnaireClient.del(
                `questionnaire:sections:template:${section.TemplateId}`
            );

        }


        return res.status(200).json({

            success: true,

            message:
                "Section updated successfully.",

            data: section

        });


    } catch (error) {

        console.error(
            "UpdateSection ERROR:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// DELETE SECTION
// DELETE /api/questionnaire/sections/:id
// ======================================================

exports.DeleteSection = async (req, res) => {

    try {

        const { id } = req.params;


        const section =
            await QuestionnaireSection.findByIdAndDelete(
                id
            );


        if (!section) {

            return res.status(404).json({

                success: false,

                message:
                    "Section not found."

            });

        }


        await questionnaireClient.del(
            `questionnaire:section:${id}`
        );


        if (section.TemplateId) {

            await questionnaireClient.del(
                `questionnaire:sections:template:${section.TemplateId}`
            );

        }


        return res.status(200).json({

            success: true,

            message:
                "Section deleted successfully."

        });


    } catch (error) {

        console.error(
            "DeleteSection ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }
 
};