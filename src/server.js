import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";
import routes from "./routes/indexRoutes.js";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { healthCheckRoute } from "./routes/healthRoutes.js";

config();

const app = express();
const PORT = process.env.PORT || 5001;
const NODE_ENV = process.env.NODE_ENV || "development";

// ==================== MIDDLEWARE ====================

// Body parsing
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Cookie parsing
app.use(cookieParser());

// Compression
app.use(compression());

// Security
app.use(helmet());

// CORS Configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));

// Request logging
if (NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// Request timeout
app.use((req, res, next) => {
  req.setTimeout(30000); // 30 seconds
  res.setTimeout(30000);
  next();
});

// ==================== ROUTES ====================

// Health check endpoint
app.use("/health", healthCheckRoute);

// API routes
routes(app);

// 404 handler
app.use((req, res) => {
  return res.status(404).json({
    status: "error",
    statusCode: 404,
    message: "Route not found",
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// ==================== SERVER STARTUP ====================

let server;

/**
 * Start the server with database connection
 * Database connection must succeed before server starts listening
 */
const startServer = async () => {
  try {
    // Connect to database FIRST - server only starts if DB connection succeeds
    await connectDB();

    // Start the server only after successful database connection
    server = app.listen(PORT, () => {
      console.log(`[${new Date().toISOString()}] ✅ Server is running on port ${PORT} in ${NODE_ENV} mode`);
    });
  } catch (error) {
    console.error("[Server Startup Failed]", {
      timestamp: new Date().toISOString(),
      message: "Failed to start server - database connection error",
      error: error.message,
      ...(NODE_ENV === "development" && { stack: error.stack }),
    });
    await disconnectDB();
    process.exit(1);
  }
};

// Start the server
startServer();

// ==================== PROCESS ERROR HANDLERS ====================

process.on("unhandledRejection", (reason, promise) => {
  console.error("[Unhandled Rejection]", {
    timestamp: new Date().toISOString(),
    promise,
    reason,
  });
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

process.on("uncaughtException", (error) => {
  console.error("[Uncaught Exception]", {
    timestamp: new Date().toISOString(),
    error: error.message,
    stack: error.stack,
  });
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

process.on("SIGTERM", async () => {
  console.info("[SIGTERM] Signal received. Shutting down gracefully...");
  if (server) {
    server.close(async () => {
      await disconnectDB();
      console.log("[SIGTERM] Server closed. Exiting process.");
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
});

process.on("SIGINT", async () => {
  console.info("[SIGINT] Signal received. Shutting down gracefully...");
  if (server) {
    server.close(async () => {
      await disconnectDB();
      console.log("[SIGINT] Server closed. Exiting process.");
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
});

export default server;
