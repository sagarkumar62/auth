import userRepository from '../repositories/implementation/mongoUserRepository.js';

class UserService {

  /**
   * Get user profile
   */
  async getUserProfile(userId) {

    const user = await userRepository.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      bio: user.bio,
      phoneNumber: user.phoneNumber,
      address: user.address,
      socialLinks: user.socialLinks,
      isVerified: user.isVerified
    };
  }

  /**
   * Verify email
   */
  async verifyUserEmail(token) {

    const user = await userRepository.findByToken(token);

    if (!user) {
      throw new Error("Invalid or expired verification token.");
    }

    return await userRepository.updateVerificationStatus(user._id, true);
  }
}

export default new UserService();