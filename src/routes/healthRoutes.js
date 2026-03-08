import express from "express";
import { prisma } from "../config/db.js";

const router = express.Router();

/**
 * Health check endpoint
 * Verifies server and database connectivity
 * @route GET /health
 */
router.get("/", async (req, res) => {
  try {
    // Check database connection with a simple query
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      status: "success",
      statusCode: 200,
      message: "Server is healthy",
      data: {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || "development",
        database: "connected",
      },
    });
  } catch (error) {
    console.error("[Health Check] Database connection failed", {
      timestamp: new Date().toISOString(),
      error: error.message,
    });
    return res.status(503).json({
      status: "error",
      statusCode: 503,
      message: "Service unavailable - database connection error",
      data: {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        database: "disconnected",
        error: process.env.NODE_ENV === "development" ? error.message : undefined,
      },
    });
  }
});

export const healthCheckRoute = router;
