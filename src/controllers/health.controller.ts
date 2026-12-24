import { Request, Response } from "express";
import { env } from "../config/env";
import { checkDatabaseConnection } from "../config/prisma";

/**
 * Health check endpoint handler to verify the API server and database connection.
 */
export const getHealthStatus = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    await checkDatabaseConnection();

    res.status(200).json({
      success: true,
      message: "Jusglidedglow backend is running successfully",
      database: "connected",
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Database connection failed";

    res.status(503).json({
      success: false,
      message: "Jusglidedglow backend is running, but database connection failed",
      database: "disconnected",
      ...(env.nodeEnv === "development" && { error: errorMessage }),
    });
  }
};
