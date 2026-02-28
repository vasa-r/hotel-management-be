import prisma from "../config/prisma-client";
import type { CreateReview } from "../schemas/review-schema";
import { statusCode } from "../schemas/types";
import { AppError } from "../utils/error";

export class ReviewService {
  static async createReview(data: CreateReview & { userId: string }) {
    const { rating, bookingId, comment, userId } = data;
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      throw new AppError(statusCode.NOT_FOUND, "Booking not found");
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkOutDate = new Date(booking.check_out_date);
    const canReview = booking.status === "Confirmed" && checkOutDate < today;

    if (!canReview) {
      throw new AppError(statusCode.FORBIDDEN, "You can't post review");
    }

    const review = await prisma.review.create({
      data: {
        rating: rating,
        booking_id: bookingId,
        comment: comment,
        user_id: userId,
        hotel_id: booking.hotel_id,
      },
    });

    return review;
  }
}
