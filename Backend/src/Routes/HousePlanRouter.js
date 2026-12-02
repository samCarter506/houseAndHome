const router = require("express").Router();

const HousePlanController =
    require("../Controllers/HousePlanController");

const Authenticate =
    require("../middleware/JwtService");
const RequireRole =
    require("../middleware/requireRole");


// =====================================================
// PROCESSING HOUSE PLANS
// =====================================================

router.get(
    "/processing",
    Authenticate,
    HousePlanController.GetProcessingHousePlans
);




// =====================================================
// COMPLETED HOUSE PLANS
// =====================================================

router.get(
    "/completed",
    Authenticate,
    HousePlanController.GetCompletedHousePlans
);


// CLIENT HOUSE PLAN DOWNLOAD
router.get(
    "/:id/download",
    Authenticate,
    HousePlanController.GetClientDownload
);

// =====================================================
// HOUSE PLAN BY QUESTIONNAIRE
// =====================================================

router.get(
    "/questionnaire/:id",
    Authenticate,
    HousePlanController.Get
);


// =====================================================
// HOUSE PLAN BY ID
// =====================================================

router.get(
    "/:id",
    Authenticate,
    HousePlanController.GetById
);


// =====================================================
// ALL HOUSE PLANS
// =====================================================

router.get(
    "/",
    Authenticate,
    HousePlanController.GetAll
);


// =====================================================
// DELETE
// =====================================================

router.delete(
    "/:id",
    Authenticate,
    HousePlanController.Delete
);
// CLOUDINARY UPLOAD SIGNATURE
router.post(
    "/:id/upload-signature",
    Authenticate,
    RequireRole("Admin"),
    HousePlanController.GetUploadSignature
);

// SAVE VERIFIED CLOUDINARY UPLOAD
router.put(
    "/:id/upload",
    Authenticate,
    RequireRole("Admin"),
    HousePlanController.UploadDesign
);

module.exports = router;