import { Router } from "express";
import verifyToken from "../middleware/verify-token";
import customerOnly from "../middleware/customer-only";
import { validate } from "../middleware/validate";
import { createReviewSchema } from "../schemas/review-schema";
import { ReviewController } from "../controllers/review-controller";

const reviewRoute = Router();

reviewRoute.post(
  "/",
  verifyToken,
  customerOnly,
  validate(createReviewSchema),
  ReviewController.createReview,
);

export default reviewRoute;
