/**
 * Standard success response formatter
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {Object} data - Response data payload
 * @param {string} message - Response message
 * @returns {Object} JSON response
 */
const successResponse = (res, statusCode = 200, data = {}, message = "Success") => {
  return res.status(statusCode).json({
    status: "success",
    statusCode,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Standard error response formatter
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {Object} errors - Error details object
 * @param {string} message - Error message
 * @returns {Object} JSON response
 */
const errorResponse = (res, statusCode = 500, errors = {}, message = "Error") => {
  return res.status(statusCode).json({
    status: "error",
    statusCode,
    message,
    errors,
    timestamp: new Date().toISOString(),
  });
};

export { successResponse, errorResponse };
