const User = require("../models/User");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PROFILE_FIELDS = new Set(["name", "email", "phone", "bio", "avatar"]);
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_BYTES = 72;

const publicProfile = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  phone: user.phone || "",
  bio: user.bio || "",
  avatar: user.avatar || "",
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const validateProfileInput = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Profile data must be a JSON object." };
  }

  const keys = Object.keys(body);
  if (keys.length === 0) return { error: "Provide at least one profile field." };

  const unknownField = keys.find((key) => !PROFILE_FIELDS.has(key));
  if (unknownField) return { error: `Profile field '${unknownField}' cannot be updated.` };

  const values = {};
  for (const [key, value] of Object.entries(body)) {
    if (typeof value !== "string") {
      return { error: `${key} must be a string.` };
    }

    const trimmedValue = value.trim();
    if (key === "name") {
      if (trimmedValue.length < 2 || trimmedValue.length > 80) {
        return { error: "Name must be between 2 and 80 characters." };
      }
      values.name = trimmedValue;
    } else if (key === "email") {
      const email = trimmedValue.toLowerCase();
      if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
        return { error: "Provide a valid email address." };
      }
      values.email = email;
    } else if (key === "phone") {
      if (trimmedValue.length > 32) {
        return { error: "Phone must be 32 characters or fewer." };
      }
      values.phone = trimmedValue;
    } else if (key === "bio") {
      if (value.length > 500) return { error: "Bio must be 500 characters or fewer." };
      values.bio = value;
    } else if (key === "avatar") {
      if (value.length > 2048) return { error: "Avatar must be 2048 characters or fewer." };
      values.avatar = value;
    }
  }

  return { values };
};

const createUserController = ({ UserModel = User } = {}) => ({
  changePassword: async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ message: "Password data must be a JSON object." });
    }
    if (
      Object.keys(body).some((key) => !["currentPassword", "newPassword"].includes(key)) ||
      typeof body.currentPassword !== "string" ||
      typeof body.newPassword !== "string" ||
      body.newPassword.length < PASSWORD_MIN_LENGTH ||
      Buffer.byteLength(body.newPassword, "utf8") > PASSWORD_MAX_BYTES
    ) {
      return res.status(400).json({
        message: "Provide the current password and a new password of at least 8 characters.",
      });
    }

    try {
      const user = await UserModel.findById(req.user.id).select("+password");
      if (!user) return res.status(404).json({ message: "Profile not found." });
      if (!(await user.comparePassword(body.currentPassword))) {
        return res.status(400).json({ message: "Current password is incorrect." });
      }

      user.password = body.newPassword;
      user.passwordChangedAt = new Date();
      await user.save();
      return res.json({ message: "Password updated successfully." });
    } catch (error) {
      if (error.name === "ValidationError") {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: "Unable to update password." });
    }
  },

  getProfile: async (req, res) => {
    try {
      const user = await UserModel.findById(req.user.id);
      if (!user) return res.status(404).json({ message: "Profile not found." });
      return res.json(publicProfile(user));
    } catch (_error) {
      return res.status(500).json({ message: "Unable to retrieve profile." });
    }
  },

  updateProfile: async (req, res) => {
    const { values, error } = validateProfileInput(req.body);
    if (error) return res.status(400).json({ message: error });

    try {
      const user = await UserModel.findByIdAndUpdate(
        req.user.id,
        { $set: values },
        { new: true, runValidators: true }
      );
      if (!user) return res.status(404).json({ message: "Profile not found." });
      return res.json(publicProfile(user));
    } catch (updateError) {
      if (updateError.code === 11000) {
        return res.status(409).json({ message: "An account with this email already exists." });
      }
      if (updateError.name === "ValidationError" || updateError.name === "CastError") {
        return res.status(400).json({ message: updateError.message });
      }
      return res.status(500).json({ message: "Unable to update profile." });
    }
  },
});

module.exports = createUserController();
module.exports.createUserController = createUserController;
module.exports.publicProfile = publicProfile;
module.exports.validateProfileInput = validateProfileInput;
