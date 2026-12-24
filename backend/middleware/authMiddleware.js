const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createAuthMiddleware = ({
  UserModel = User,
  jwtLibrary = jwt,
  getEnv = () => process.env,
} = {}) => async (req, res, next) => {
  const authorization = req.get("authorization");
  const [scheme, token] = authorization ? authorization.split(" ") : [];

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication token required." });
  }

  const { JWT_SECRET } = getEnv();
  if (!JWT_SECRET) {
    return res.status(500).json({ message: "Authentication is not configured." });
  }

  try {
    const payload = jwtLibrary.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
    if (typeof payload.sub !== "string") {
      return res.status(401).json({ message: "Invalid or expired authentication token." });
    }

    if (!Number.isInteger(payload.iat)) {
      return res.status(401).json({ message: "Invalid or expired authentication token." });
    }

    const user = await UserModel.findById(payload.sub);
    if (!user) {
      return res.status(401).json({ message: "Invalid or expired authentication token." });
    }
    if (
      user.passwordChangedAt &&
      payload.iat <= Math.floor(user.passwordChangedAt.getTime() / 1000)
    ) {
      return res.status(401).json({ message: "Invalid or expired authentication token." });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Invalid or expired authentication token." });
    }
    return res.status(500).json({ message: "Unable to authenticate request." });
  }
};

module.exports = createAuthMiddleware();
module.exports.createAuthMiddleware = createAuthMiddleware;
