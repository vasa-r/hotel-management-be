import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/error";
import { statusCode } from "../schemas/types";

const customerOnly = (req: Request, res: Response, next: NextFunction) => {
  try {
    const role = req.user?.role;

    if (role !== "Customer") {
      throw new AppError(statusCode.UNAUTHORIZED, "Only customer can pass");
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default customerOnly;
