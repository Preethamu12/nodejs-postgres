import { findUserByEmail, registerUser, loginUser } from "../services/authService.js";
import { errorResponse, successResponse } from "../utils/response.js";
import { clearAuthCookie, setAuthCookie } from "../utils/cookies.js";

/**
 * Register a new user
 * @route POST /auth/register
 * @param {Object} req - Express request object
 * @param {string} req.body.name - User name
 * @param {string} req.body.email - User email
 * @param {string} req.body.password - User password
 * @param {Object} res - Express response object
 */
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Input validation
    if (!name || !email || !password) {
      return errorResponse(
        res,
        400,
        {
          ...(!name && { name: "Name is required" }),
          ...(!email && { email: "Email is required" }),
          ...(!password && { password: "Password is required" }),
        },
        "Validation failed",
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return errorResponse(res, 400, { email: "Invalid email format" }, "Validation failed");
    }

    // Password length validation
    if (password.length < 6) {
      return errorResponse(res, 400, { password: "Password must be at least 6 characters" }, "Validation failed");
    }

    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return errorResponse(res, 409, { email: "Email already registered" }, "User already exists");
    }

    // Create new user
    const newUser = await registerUser(name, email, password);

    return successResponse(res, 201, { user: newUser }, "User registered successfully");
  } catch (error) {
    console.error("Error in register controller:", error);
    return errorResponse(res, 500, { error: error.message }, "Failed to register user");
  }
};

/**
 * Login user
 * @route POST /auth/login
 * @param {Object} req - Express request object
 * @param {string} req.body.email - User email
 * @param {string} req.body.password - User password
 * @param {Object} res - Express response object
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!email || !password) {
      return errorResponse(
        res,
        400,
        {
          ...(!email && { email: "Email is required" }),
          ...(!password && { password: "Password is required" }),
        },
        "Validation failed",
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return errorResponse(res, 400, { email: "Invalid email format" }, "Validation failed");
    }

    // Find user by email
    const user = await findUserByEmail(email);
    if (!user) {
      return errorResponse(res, 401, { email: "Invalid email or password" }, "Authentication failed");
    }

    // Authenticate and login user
    const authenticatedUser = await loginUser(user, password);

    // Set authentication cookie
    setAuthCookie(res, authenticatedUser.accessToken);

    return successResponse(res, 200, { user: authenticatedUser }, "User logged in successfully");
  } catch (error) {
    console.error("Error in login controller:", error);

    // Handle invalid credentials specifically
    if (error.message === "Invalid credentials") {
      return errorResponse(res, 401, { password: "Invalid email or password" }, "Authentication failed");
    }

    return errorResponse(res, 500, { error: error.message }, "Failed to login user");
  }
};

const logout = async (req, res) => {
  try {
    clearAuthCookie(res);
    return successResponse(res, 200, {}, "User logged out successfully");
  } catch (error) {
    console.error("Error in logout controller:", error);
    return errorResponse(res, 500, { error: error.message }, "Failed to logout user");
  }
};
export { register, login, logout };
