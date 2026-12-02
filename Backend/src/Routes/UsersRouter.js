const express = require("express");
const Auth = require("../middleware/JwtService");
const router = express.Router();
const userController = require("../Controllers/UsersController");



router.get("/profile/me",Auth,userController.getMyProfile)
      .put("/profile/me",Auth,userController.updateMyProfile)
      .put("/profile/change-password", Auth,userController.changeMyPassword)
      .get("/", Auth, userController.getUsers)
      .get("/:id", Auth, userController.getUserById)
      .post("/",Auth, userController.createUser)
      .put("/:id", Auth, userController.updateUser)
      .delete("/:id", Auth, userController.deleteUser)

module.exports = router;