const router = require("express").Router();

const controller =
    require("../Controllers/QuestionnaireSectionController");

router.get(
    "/template/:templateId",
    controller.GetSections
);

router.post(
    "/",
    controller.CreateSection
);

router.put(
    "/:id",
    controller.UpdateSection
);

router.delete(
    "/:id",
    controller.DeleteSection
);

module.exports = router;