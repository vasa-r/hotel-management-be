import { getEnv } from "../utils/get-env";

export const envConfig = {
  server: {
    env: getEnv("NODE_ENV", "development"),
    port: getEnv("PORT", "3000"),
    allowedOrigins: [""],
  },
  database: {
    url: getEnv(
      "DATABASE_URL",
      "postgres://postgres:postgres@localhost:5432/hotel_booking_db",
    ),
  },
  jwt: {
    secret: getEnv("JWT_SECRET", "secret"),
    expiresIn: getEnv("JWT_EXPIRES_IN", "24h"),
  },
};
