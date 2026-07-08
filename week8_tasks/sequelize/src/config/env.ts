import dotenv from "dotenv";
dotenv.config();

const getEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value || "";
};

export const env = {
  DB_NAME: getEnv("DB_NAME"),
  DB_USER: getEnv("DB_USER"),
  DB_PASS: getEnv("DB_PASS"),
  DB_HOST: getEnv("DB_HOST"),
  DB_DIALECT:getEnv("DB_DIALECT") as "mysql",
  DB_PORT:Number(getEnv("DB_PORT")),
  PORT: Number(getEnv("PORT")),
};
