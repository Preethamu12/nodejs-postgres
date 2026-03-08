import { prisma } from "../config/db.js";
import { comparePassword, encryptPassword, generateToken } from "../utils/tokens.js";

/**
 * Find user by email
 * @param {string} email - User email address
 * @returns {Object|null} User object or null
 */
const findUserByEmail = async (email) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        createdAt: true,
      },
    });
    return user;
  } catch (error) {
    console.error("Error finding user by email:", error);
    throw new Error("Database error while finding user");
  }
};

/**
 * Create a new user
 * @param {string} name - User name
 * @param {string} email - User email
 * @param {string} password - User password (will be hashed)
 * @returns {Object} Created user object with id, name, email
 */
const registerUser = async (name, email, password) => {
  try {
    const hashedPassword = await encryptPassword(password);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return newUser;
  } catch (error) {
    console.error("Error registering user:", error);
    throw new Error(error.message || "Error creating user");
  }
};

/**
 * Authenticate user and generate tokens
 * @param {Object} user - User object from database
 * @param {string} password - Password to verify
 * @returns {Object} User object with access token
 */
const loginUser = async (user, password) => {
  try {
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    // Generate JWT token
    const accessToken = generateToken(user);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      accessToken,
    };
  } catch (error) {
    console.error("Error logging in user:", error);
    throw new Error(error.message || "Error during login");
  }
};

export { findUserByEmail, registerUser, loginUser };
