const router = require("express").Router();

const controller = require("../Controllers/QuestionController");

// Get all questions belonging to a section
router.get("/section/:sectionId", controller.GetQuestions);

// Create question
router.post("/", controller.CreateQuestion);

// Get single question
router.get("/:id", controller.GetQuestion);

// Update question
router.put("/:id", controller.UpdateQuestion);

// Delete question
router.delete("/:id", controller.DeleteQuestion);

module.exports = router;