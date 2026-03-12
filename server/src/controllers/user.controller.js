import userService from '../services/user.service.js';

class UserController {

  /**
   * GET /api/users/profile
   * PROTECTED ROUTE
   */
  async getProfile(req, res) {
    try {

      const userId = req.user.id;

      const profile = await userService.getUserProfile(userId);

      res.status(200).json(profile);

    } catch (error) {

      res.status(404).json({ message: error.message });

    }
  }

}

export default new UserController();