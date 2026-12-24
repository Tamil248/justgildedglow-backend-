import cors from "cors";
import express, { Application } from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { checkDatabaseConnection } from "./config/prisma";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";
import apiRouter from "./routes";

const app: Application = express();

// Security & request parsing middleware
app.use(helmet());
app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API v1 routes
app.use("/api/v1", apiRouter);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

async function startServer(): Promise<void> {
  try {
    await checkDatabaseConnection();
    console.log("[Jusglidedglow] Neon PostgreSQL database connected successfully");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`[Jusglidedglow] Database connection failed: ${message}`);
  }

  app.listen(env.port, () => {
    console.log(
      `[Jusglidedglow] Backend server running in ${env.nodeEnv} mode on http://localhost:${env.port}`
    );
  });
}

void startServer();

export default app;
