import express from 'express';
const router = express.Router();

import userController from '../controllers/user.controller.js';
import protect from '../middlewares/auth.middleware.js';

/**
 * GET /api/users/profile
 */
router.get(
  '/profile',
  protect,
  userController.getProfile
);

export default router;