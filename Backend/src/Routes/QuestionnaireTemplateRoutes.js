const router = require("express").Router();

const controller =
    require("../Controllers/QuestionnaireTemplateController");

router.get(
    "/",
    controller.GetTemplates
); 

router.get(
    "/active",
    controller.GetActiveTemplate
);

router.get(
    "/:id",
    controller.GetTemplate
);

router.post(
    "/",
    controller.CreateTemplate
);

router.put(
    "/:id",
    controller.UpdateTemplate
);

router.delete(
    "/:id",
    controller.DeleteTemplate
);

module.exports = router;