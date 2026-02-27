import type { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/auth-service";
import { statusCode } from "../schemas/types";
import { successRes } from "../utils/response-structure";

export class AuthController {
  static async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password, role, phone } = req.body;

      const user = await AuthService.signup({
        name,
        email,
        password,
        role,
        phone,
      });

      res.status(statusCode.CREATED).json(successRes("User created", user));
    } catch (error) {
      next(error);
    }
  }
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const user = await AuthService.login({ email, password });

      res.status(statusCode.OK).json(successRes("Login successful", user));
    } catch (error) {
      next(error);
    }
  }
}
