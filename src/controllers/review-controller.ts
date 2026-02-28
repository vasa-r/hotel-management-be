import type { NextFunction, Request, Response } from "express";
import { ReviewService } from "../services/review.service";
import { statusCode } from "../schemas/types";
import { successRes } from "../utils/response-structure";

export class ReviewController {
  static async createReview(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const userId = req.user!.id;

      const review = await ReviewService.createReview({ ...data, userId });

      res.status(statusCode.CREATED).json(successRes("Review posted", review));
    } catch (error) {
      next(error);
    }
  }
}
