import express from "express";
import morgan from "morgan";
import applySecurity from "./middleware/security-headers";
import { envConfig } from "./config/config-env";
import { stream } from "./logger/logger";
import { statusCode } from "./schemas/types";
import { errorRes, successRes } from "./utils/response-structure";
import v1 from "./routes/v1-route";
import errorHandler from "./middleware/error-handler";

const app = express();

app.use(express.json());
app.use(applySecurity);
app.use(
  morgan(envConfig.server.env === "development" ? "dev" : "combined", {
    stream,
  }),
);

app.get("/", (_, res) => {
  res.status(statusCode.OK).json(successRes("Yo! up n runnin mate!"));
});

app.use("/api/v1", v1);

app.use((req, res) => {
  res
    .status(statusCode.NOT_FOUND)
    .json(errorRes(`Endpoint not found - ${req.originalUrl}`));
});

app.use(errorHandler);

export default app;
