const express = require("express");
const authController = require("../controllers/authController");
const { createAuthController } = authController;

const createAuthRouter = (options) => {
  const router = express.Router();
  const controller = createAuthController(options);

  router.post("/register", controller.register);
  router.post("/login", controller.login);

  return router;
};

const router = createAuthRouter();

module.exports = router;
module.exports.createAuthRouter = createAuthRouter;
