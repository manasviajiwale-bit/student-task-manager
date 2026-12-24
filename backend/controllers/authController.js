const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_BYTES = 72;

const publicUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
});

const createAuthController = ({
  UserModel = User,
  jwtLibrary = jwt,
  getEnv = () => process.env,
} = {}) => ({
  register: async (req, res) => {
    const { name, email, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 80 ||
      !EMAIL_PATTERN.test(normalizedEmail) ||
      typeof password !== "string" ||
      password.length < PASSWORD_MIN_LENGTH ||
      Buffer.byteLength(password, "utf8") > PASSWORD_MAX_BYTES
    ) {
      return res.status(400).json({
        message: "Provide a valid name, email, and password of 8 or more characters and at most 72 UTF-8 bytes.",
      });
    }

    const env = getEnv();
    if (!env.JWT_SECRET) {
      return res.status(500).json({ message: "Authentication is not configured." });
    }

    try {
      const existingUser = await UserModel.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(409).json({ message: "An account with this email already exists." });
      }

      const user = await UserModel.create({
        name: name.trim(),
        email: normalizedEmail,
        password,
      });
      const token = createToken(user, env, jwtLibrary);

      return res.status(201).json({ user: publicUser(user), token });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({ message: "An account with this email already exists." });
      }
      if (error.name === "ValidationError") {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: "Unable to register account." });
    }
  },

  login: async (req, res) => {
    const { email, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!EMAIL_PATTERN.test(normalizedEmail) || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Provide a valid email and password." });
    }

    const env = getEnv();
    if (!env.JWT_SECRET) {
      return res.status(500).json({ message: "Authentication is not configured." });
    }

    try {
      const user = await UserModel.findOne({ email: normalizedEmail }).select(
        "+password +passwordChangedAt"
      );
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: "Invalid email or password." });
      }

      const token = createToken(user, env, jwtLibrary);
      return res.status(200).json({ user: publicUser(user), token });
    } catch (error) {
      return res.status(500).json({ message: "Unable to log in." });
    }
  },
});

const createToken = (user, env, jwtLibrary) => {
  const currentIat = Math.floor(Date.now() / 1000);
  const changedAtIat = user.passwordChangedAt
    ? Math.floor(user.passwordChangedAt.getTime() / 1000) + 1
    : currentIat;
  const issuedAt = Math.max(currentIat, changedAtIat);

  return jwtLibrary.sign(
    { sub: user._id.toString(), iat: issuedAt },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN || "1d" }
  );
};

module.exports = createAuthController();
module.exports.createAuthController = createAuthController;
