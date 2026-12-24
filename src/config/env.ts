import dotenv from "dotenv";

dotenv.config();

interface EnvConfig {
  port: number;
  nodeEnv: string;
  frontendUrl: string;
  databaseUrl: string;
  directUrl: string;
}

const parsedPort = Number(process.env.PORT ?? 4000);

export const env: EnvConfig = {
  port: Number.isNaN(parsedPort) ? 4000 : parsedPort,
  nodeEnv: process.env.NODE_ENV ?? "development",
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:3000",
  databaseUrl: process.env.DATABASE_URL ?? "",
  directUrl: process.env.DIRECT_URL ?? "",
};
