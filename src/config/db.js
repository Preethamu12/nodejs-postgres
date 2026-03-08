import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
config();

const connectionString = process.env.DATABASE_URL;

// Validate DATABASE_URL is configured
if (!connectionString) {
  console.error("[Database Error] DATABASE_URL environment variable is not configured");
  process.exit(1);
}

const pool = new pg.Pool({
  connectionString,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

/**
 * Connect to the database
 * @throws {Error} If connection fails
 */
const connectDB = async () => {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;
    console.log("[Database] Connected successfully");
    return true;
  } catch (error) {
    console.error("[Database Connection Error]", {
      timestamp: new Date().toISOString(),
      error: error.message,
      code: error.code,
    });
    throw error;
  }
};

/**
 * Disconnect from the database
 */
const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    console.log("[Database] Disconnected successfully");
  } catch (error) {
    console.error("[Database Disconnection Error]", {
      timestamp: new Date().toISOString(),
      error: error.message,
    });
  }
};

export { prisma, connectDB, disconnectDB };
