const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

const createUserRouter = ({
  controller = userController,
  authenticate = authMiddleware,
} = {}) => {
  const router = express.Router();
  router.use(authenticate);
  router.put("/change-password", controller.changePassword);
  router.get("/profile", controller.getProfile);
  router.put("/profile", controller.updateProfile);
  return router;
};

module.exports = createUserRouter();
module.exports.createUserRouter = createUserRouter;
