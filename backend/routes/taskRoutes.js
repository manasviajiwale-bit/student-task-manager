const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const taskController = require("../controllers/taskController");

const createTaskRouter = ({
  controller = taskController,
  authenticate = authMiddleware,
} = {}) => {
  const router = express.Router();
  router.use(authenticate);
  router.post("/", controller.createTask);
  router.get("/", controller.getTasks);
  router.put("/:id", controller.updateTask);
  router.delete("/:id", controller.deleteTask);
  return router;
};

module.exports = createTaskRouter();
module.exports.createTaskRouter = createTaskRouter;
