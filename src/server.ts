import app from "./app";
import { envConfig } from "./config/config-env";
import prisma from "./config/prisma-client";
import logger from "./logger/logger";

const PORT = envConfig.server.port;

const startServer = async () => {
  try {
    // await prisma.$connect();

    app.listen(PORT, () => {
      logger.info(
        `Server is running on port ${PORT} in ${envConfig.server.env} mode.`,
      );
    });
  } catch (error) {
    logger.error("Error starting server.");
    process.exit(1);
  }
};

startServer().catch((err) => {
  logger.error(err);
  process.exit(1);
});
