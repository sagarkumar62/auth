import express from "express";
const router = express.Router();

// Import Controllers
import authController from "../controllers/auth.controller.js";

// Import Middleware & Validators
import validate from "../middlewares/validate.middleware.js";
import { loginSchema, verifyTokenSchema } from "../middlewares/validators/auth.validator.js";
import { registerSchema } from "../middlewares/validators/user.validator.js";

/**
 * @route   POST /api/auth/register
 */
router.post(
  "/register",
  (req,res,next)=>{
    console.log("Route hit");
    next();
  },
  validate(registerSchema),
  authController.register
);

/**
 * @route   POST /api/auth/login
 */
router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

/**
 * @route   GET /api/auth/verify/:token
 */
router.get(
  "/verify/:token",
  authController.verifyEmail
);

export default router;