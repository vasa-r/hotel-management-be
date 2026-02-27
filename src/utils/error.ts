import { ZodError } from "zod";
import logger from "../logger/logger";
import { statusCode } from "../schemas/types";

export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(statusCode: number, message: string, isOperational = true) {
    super(message);

    this.statusCode = statusCode;
    this.isOperational = isOperational;

    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const handleError = (err: unknown) => {
  if (err instanceof AppError && err.isOperational) {
    return {
      success: false,
      statusCode: err.statusCode,
      message: err.message,
    };
  }

  if (err instanceof ZodError) {
    const message = err.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join(", ");
    return {
      success: false,
      statusCode: statusCode.NOT_ACCEPTABLE,
      message,
    };
  }

  return {
    success: false,
    statusCode: 500,
    message: "An unexpected error occurred. Please try again later.",
  };
};
