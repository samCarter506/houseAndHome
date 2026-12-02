const QuestionnaireQuestion =
    require("../db_schema/QuestionSchema");

const mongoose =
    require("mongoose");

const {
    questionnaireClient
} = require("../middleware/RedisServer");


// ======================================================
// REDIS DB 1
// QUESTIONNAIRE QUESTIONS
// ======================================================


// ======================================================
// GET QUESTIONS BY SECTION
// GET /api/questionnaire/questions/section/:sectionId
// ======================================================

exports.GetQuestions = async (req, res) => {

    try {

        const { sectionId } = req.params;


        if (!sectionId) {

            return res.status(400).json({

                success: false,

                message:
                    "Section ID is required."

            });

        }


        const cacheKey =
            `questionnaire:questions:section:${sectionId}`;


        const cachedQuestions =
            await questionnaireClient.get(cacheKey);


        if (cachedQuestions) {

            console.log(
                "Questions: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedQuestions)
            );

        }


        const questions =
            await QuestionnaireQuestion
                .find({
                    SectionId: sectionId
                })
                .sort({
                    Order: 1
                });


        const response = {

            success: true,

            count: questions.length,

            data: questions

        };


        await questionnaireClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 300
            }
        );


        console.log(
            "Questions: From MongoDB"
        );


        return res.status(200).json(
            response
        );


    } catch (error) {

        console.error(
            "GetQuestions ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// GET SINGLE QUESTION
// GET /api/questionnaire/questions/:id
// ======================================================

exports.GetQuestion = async (req, res) => {

    try {

        const { id } = req.params;


        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid question ID."

            });

        }


        const cacheKey =
            `questionnaire:question:${id}`;


        const cachedQuestion =
            await questionnaireClient.get(cacheKey);


        if (cachedQuestion) {

            console.log(
                "Question: From Redis DB1"
            );

            return res.status(200).json(
                JSON.parse(cachedQuestion)
            );

        }


        const question =
            await QuestionnaireQuestion.findById(
                id
            );


        if (!question) {

            return res.status(404).json({

                success: false,

                message:
                    "Question not found."

            });

        }


        const response = {

            success: true,

            data: question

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
            "GetQuestion ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// CREATE QUESTION
// POST /api/questionnaire/questions
// ======================================================

exports.CreateQuestion = async (req, res) => {

    try {

        const question =
            await QuestionnaireQuestion.create(
                req.body
            );


        // Invalidate questions for section
        if (question.SectionId) {

            await questionnaireClient.del(
                `questionnaire:questions:section:${question.SectionId}`
            );

        }


        return res.status(201).json({

            success: true,

            message:
                "Question created successfully.",

            data: question

        });


    } catch (error) {

        console.error(
            "CreateQuestion ERROR:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// UPDATE QUESTION
// PUT /api/questionnaire/questions/:id
// ======================================================

exports.UpdateQuestion = async (req, res) => {

    try {

        const { id } = req.params;


        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid question ID."

            });

        }


        const oldQuestion =
            await QuestionnaireQuestion.findById(id);


        if (!oldQuestion) {

            return res.status(404).json({

                success: false,

                message:
                    "Question not found."

            });

        }


        const question =
            await QuestionnaireQuestion.findByIdAndUpdate(

                id,

                req.body,

                {
                    new: true,
                    runValidators: true
                }

            );


        // Remove specific question cache
        await questionnaireClient.del(
            `questionnaire:question:${id}`
        );


        // Remove old section cache
        if (oldQuestion.SectionId) {

            await questionnaireClient.del(
                `questionnaire:questions:section:${oldQuestion.SectionId}`
            );

        }


        // If question moved to another section,
        // clear new section cache as well.
        if (
            question.SectionId &&
            question.SectionId.toString() !==
            oldQuestion.SectionId?.toString()
        ) {

            await questionnaireClient.del(
                `questionnaire:questions:section:${question.SectionId}`
            );

        }


        return res.status(200).json({

            success: true,

            message:
                "Question updated successfully.",

            data: question

        });


    } catch (error) {

        console.error(
            "UpdateQuestion ERROR:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================================
// DELETE QUESTION
// DELETE /api/questionnaire/questions/:id
// ======================================================

exports.DeleteQuestion = async (req, res) => {

    try {

        const { id } = req.params;


        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid question ID."

            });

        }


        const question =
            await QuestionnaireQuestion.findByIdAndDelete(
                id
            );


        if (!question) {

            return res.status(404).json({

                success: false,

                message:
                    "Question not found."

            });

        }


        // Remove individual question
        await questionnaireClient.del(
            `questionnaire:question:${id}`
        );


        // Remove section question list
        if (question.SectionId) {

            await questionnaireClient.del(
                `questionnaire:questions:section:${question.SectionId}`
            );

        }


        return res.status(200).json({

            success: true,

            message:
                "Question deleted successfully."

        });


    } catch (error) {

        console.error(
            "DeleteQuestion ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
