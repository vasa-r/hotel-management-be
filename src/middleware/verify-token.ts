import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../schemas/types";
import { AppError } from "../utils/error";
import { AuthService } from "../services/auth-service";

const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      throw new AppError(statusCode.UNAUTHORIZED, "Header not found");
    }

    const token = header.split(" ")[1];

    if (!token) {
      throw new AppError(statusCode.UNAUTHORIZED, "UNAUTHORIZED");
    }

    const decoded = AuthService.verifyValidToken(token);

    if (!decoded) {
      throw new AppError(statusCode.UNAUTHORIZED, "UNAUTHORIZED");
    }

    req.user = decoded;

    next();
  } catch (error) {
    next(error);
  }
};

export default verifyToken;
