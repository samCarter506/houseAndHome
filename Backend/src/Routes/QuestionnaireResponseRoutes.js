const router=require("express").Router();

const controller=
require("../Controllers/QuestionnaireResponseController");

router.get("/",controller.GetResponses);

router.get("/:id",controller.GetResponse);

router.post("/draft",controller.SaveDraft);

router.put("/submit/:id",controller.SubmitQuestionnaire);

module.exports=router; 