import User from '../../models/user.model.js';
import IUserRepository from '../contract/IUserRepository.js';
/**
 * Concrete implementation of IUserRepository for MongoDB/Mongoose.
 */
class MongoUserRepository extends IUserRepository {
  /**
   * Saves a new user to MongoDB
   * @param {Object} userData - { name, email, password }
   */
  async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  /**
   * Finds a user by email and explicitly selects the password field
   * for login verification purposes.
   */
  async findByEmail(email) {
    return await User.findOne({ email }).select('+password');
  }

  /**
   * Finds a user by their MongoDB ObjectId
   */
  async findById(id) {
    return await User.findById(id);
  }

  /**
   * Updates the verification status of a user
   */
  async updateVerificationStatus(id, status) {
    return await User.findByIdAndUpdate(
      id, 
      { isVerified: status }, 
      { new: true, runValidators: true }
    );
  }

  /**
   * Finds a user by a verification token
   */
  async findByToken(token) {
    return await User.findOne({ verificationToken: token });
  }
}

export default new MongoUserRepository();