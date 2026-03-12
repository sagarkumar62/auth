import jwt from "jsonwebtoken";
import userService from "../services/user.service.js";
import config from "../config/config.js";

const JWT_SECRET = config.JWT_SECRET;

const protect = async (req, res, next) => {
  let token;

  try {
    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, JWT_SECRET);

      console.log("Decoded ID:", decoded.id);

      req.user = await userService.getUserProfile(decoded.id);

      return next();
    }

    return res.status(401).json({
      message: "Not authorized, no token provided",
    });

  } catch (error) {
    console.error("Auth Middleware Error:", error);

    return res.status(401).json({
      message: error.message,
    });
  }
};

export default protect;