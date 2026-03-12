/**
 * Interface for User Repository
 * This defines the "Shape" of any repository handling User data.
 */
class IUserRepository {
  async create(userData) {
    throw new Error("Method 'create()' must be implemented.");
  }

  async findByEmail(email) {
    throw new Error("Method 'findByEmail()' must be implemented.");
  }

  async findById(id) {
    throw new Error("Method 'findById()' must be implemented.");
  }

  async updateVerificationStatus(id, status) {
    throw new Error("Method 'updateVerificationStatus()' must be implemented.");
  }
}

export default IUserRepository;