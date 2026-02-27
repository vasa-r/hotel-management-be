import logger from "../logger/logger";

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

export const handleError = (err: Error | AppError) => {
  if (err instanceof AppError && err.isOperational) {
    return {
      success: false,
      statusCode: err.statusCode,
      message: err.message,
    };
  }

  //   if not an operational error, log it and return a generic message
  logger.error(`Unexpected error: ${err.message}`);
  return {
    success: false,
    statusCode: 500,
    message: "An unexpected error occurred. Please try again later.",
  };
};
