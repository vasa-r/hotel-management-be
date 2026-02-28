import type { NextFunction, Request, Response } from "express";
import { BookingService } from "../services/booking-service";
import { statusCode } from "../schemas/types";
import { successRes } from "../utils/response-structure";
import { BookingStatus } from "../../generated/prisma/enums";

export class BookingController {
  static async createBookng(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const userId = req.user?.id;

      const booking = await BookingService.createBooking({ ...data, userId });

      res
        .status(statusCode.CREATED)
        .json(successRes("Booking successful", booking));
    } catch (error) {
      next(error);
    }
  }
  static async getBoookings(req: Request, res: Response, next: NextFunction) {
    try {
      const status = req.query.status as string;
      const userId = req.user!.id;

      const formatStatus = status
        ? status === "confirmed"
          ? BookingStatus.Confirmed
          : BookingStatus.Cancelled
        : undefined;

      const bookings = await BookingService.getBookings(userId, formatStatus);

      res.status(statusCode.CREATED).json(successRes("Bookings", bookings));
    } catch (error) {
      next(error);
    }
  }
  static async cancelBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const bookingId = req.params["bookingId"] as string;
      const userId = req.user!.id;
      const bookings = await BookingService.cancelBooking(bookingId, userId);

      res
        .status(statusCode.CREATED)
        .json(successRes("Booking cancelled", bookings));
    } catch (error) {
      next(error);
    }
  }
}
