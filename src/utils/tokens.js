import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/**
 * Hash a password using bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 * @throws {Error} If hashing fails
 */
const encryptPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  } catch (error) {
    console.error("Error encrypting password:", error);
    throw new Error("Failed to encrypt password");
  }
};

/**
 * Compare plain text password with hashed password
 * @param {string} password - Plain text password
 * @param {string} hashedPassword - Hashed password from database
 * @returns {Promise<boolean>} True if passwords match, false otherwise
 * @throws {Error} If comparison fails
 */
const comparePassword = async (password, hashedPassword) => {
  try {
    return await bcrypt.compare(password, hashedPassword);
  } catch (error) {
    console.error("Error comparing password:", error);
    throw new Error("Failed to compare passwords");
  }
};

/**
 * Generate JWT access token
 * @param {Object} user - User object with id
 * @param {string} user.id - User ID to include in token payload
 * @returns {string} JWT token
 * @throws {Error} If token generation fails
 */
const generateToken = (user) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }
    const payload = { id: user.id };
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });
  } catch (error) {
    console.error("Error generating token:", error);
    throw new Error("Failed to generate token");
  }
};

/**
 * Generate JWT refresh token
 * @param {Object} user - User object with id
 * @param {string} user.id - User ID to include in token payload
 * @returns {string} JWT refresh token
 * @throws {Error} If token generation fails
 */
const refreshToken = (user) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }
    const payload = { id: user.id };
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });
  } catch (error) {
    console.error("Error refreshing token:", error);
    throw new Error("Failed to generate refresh token");
  }
};

export { encryptPassword, comparePassword, generateToken, refreshToken };
