import authService from '../services/auth.service.js';

class AuthController {

  register = async (req, res) => {
  console.log("Controller reached", req.body);

  try {
    const user = await authService.register(req.body);

    res.status(201).json({
      message: "User registered successfully",
      user
    });

  } catch (error) {
    console.log(error);
    res.status(400).json({ message: error.message });
  }
}

  login = async (req, res) => {
    try {
        console.log("Login Controller reached", req.body);
      const { email, password } = req.body;

      const token = await authService.login(email, password);

      res.status(200).json({
        message: "Login successful",
        token
      });

    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  verifyEmail = async (req, res) => {
    try {
      const { token } = req.params;

      const user = await authService.verifyUserEmail(token);

      res.status(200).json({
        message: "Email verified successfully"
      });

    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

}

export default new AuthController();