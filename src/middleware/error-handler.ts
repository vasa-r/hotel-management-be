import type { NextFunction, Request, Response } from "express";
import { handleError, type AppError } from "../utils/error";
import logger from "../logger/logger";
import { errorRes } from "../utils/response-structure";

const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  logger.error(err.stack || err.message);
  const errDetails = handleError(err);

  res.status(errDetails.statusCode).json(errorRes(errDetails.message));
};

export default errorHandler;
