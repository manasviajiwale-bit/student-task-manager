const mongoose = require("mongoose");
const Task = require("../models/Task");

const TASK_FIELDS = new Set([
  "title",
  "description",
  "priority",
  "dueDate",
  "completed",
]);
const PRIORITIES = new Set(["Low", "Medium", "High"]);

const validateTaskInput = (body, { requireTitle = false } = {}) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Task data must be a JSON object." };
  }

  const keys = Object.keys(body);
  const unknownFields = keys.filter((key) => !TASK_FIELDS.has(key));
  if (unknownFields.length > 0) {
    return { error: `Unknown task field: ${unknownFields[0]}.` };
  }
  if (keys.length === 0) {
    return { error: "Provide at least one task field to update." };
  }
  if (requireTitle && !Object.hasOwn(body, "title")) {
    return { error: "A task title is required." };
  }

  const values = {};
  for (const [key, value] of Object.entries(body)) {
    if (key === "title") {
      if (typeof value !== "string" || value.trim().length === 0) {
        return { error: "Task title must be a non-empty string." };
      }
      values.title = value.trim();
    } else if (key === "description") {
      if (typeof value !== "string") {
        return { error: "Task description must be a string." };
      }
      values.description = value;
    } else if (key === "priority") {
      if (!PRIORITIES.has(value)) {
        return { error: "Priority must be Low, Medium, or High." };
      }
      values.priority = value;
    } else if (key === "dueDate") {
      if (
        value !== null &&
        value !== "" &&
        (typeof value !== "string" || Number.isNaN(Date.parse(value)))
      ) {
        return { error: "Due date must be a valid date." };
      }
      values.dueDate = value || null;
    } else if (key === "completed") {
      if (typeof value !== "boolean") {
        return { error: "Completed must be a boolean." };
      }
      values.completed = value;
    }
  }

  return { values };
};

const isValidTaskId = (id) => mongoose.isObjectIdOrHexString(id);
const isValidationError = (error) =>
  error.name === "ValidationError" || error.name === "CastError";

const createTaskController = ({ TaskModel = Task } = {}) => ({
  createTask: async (req, res) => {
    const { values, error } = validateTaskInput(req.body, { requireTitle: true });
    if (error) return res.status(400).json({ message: error });

    try {
      const task = await TaskModel.create({ ...values, owner: req.user.id });
      return res.status(201).json(task);
    } catch (createError) {
      if (isValidationError(createError)) {
        return res.status(400).json({ message: createError.message });
      }
      return res.status(500).json({ message: "Unable to create task." });
    }
  },

  getTasks: async (req, res) => {
    try {
      const tasks = await TaskModel.find({ owner: req.user.id }).sort({ createdAt: -1 });
      return res.json(tasks);
    } catch (_error) {
      return res.status(500).json({ message: "Unable to retrieve tasks." });
    }
  },

  updateTask: async (req, res) => {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Task ID is invalid." });
    }

    const { values, error } = validateTaskInput(req.body);
    if (error) return res.status(400).json({ message: error });

    try {
      const task = await TaskModel.findOneAndUpdate(
        { _id: req.params.id, owner: req.user.id },
        values,
        { new: true, runValidators: true }
      );

      if (!task) return res.status(404).json({ message: "Task not found." });
      return res.json(task);
    } catch (updateError) {
      if (isValidationError(updateError)) {
        return res.status(400).json({ message: updateError.message });
      }
      return res.status(500).json({ message: "Unable to update task." });
    }
  },

  deleteTask: async (req, res) => {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Task ID is invalid." });
    }

    try {
      const task = await TaskModel.findOneAndDelete({
        _id: req.params.id,
        owner: req.user.id,
      });
      if (!task) return res.status(404).json({ message: "Task not found." });

      return res.json({ message: "Task Deleted" });
    } catch (_error) {
      return res.status(500).json({ message: "Unable to delete task." });
    }
  },
});

module.exports = createTaskController();
module.exports.createTaskController = createTaskController;
module.exports.validateTaskInput = validateTaskInput;
