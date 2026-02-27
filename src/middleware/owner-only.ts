import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/error";
import { statusCode } from "../schemas/types";

const ownerOnly = (req: Request, res: Response, next: NextFunction) => {
  try {
    const role = req.user?.role;

    if (role !== "Owner") {
      throw new AppError(statusCode.UNAUTHORIZED, "Only owner can pass");
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default ownerOnly;
