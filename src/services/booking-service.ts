import prisma from "../config/prisma-client";
import type { CreateBooking } from "../schemas/booking-schema";
import { statusCode } from "../schemas/types";
import { AppError } from "../utils/error";
import type { BookingStatus } from "../../generated/prisma/enums";

export class BookingService {
  static async createBooking(data: CreateBooking & { userId: string }) {
    const { roomId, checkInDate, checkOutDate, guests, userId } = data;

    const roomHotelId = await prisma.room.findUnique({
      where: { id: roomId },
      select: {
        hotel_id: true,
      },
    });

    if (!roomHotelId) {
      throw new AppError(statusCode.NOT_FOUND, "Room not found or unavailable");
    }

    const newCheckIn = new Date(checkInDate);
    const newCheckOut = new Date(checkOutDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (newCheckIn <= today) {
      throw new AppError(statusCode.NOT_ACCEPTABLE, "You can't book for today");
    }

    if (newCheckOut <= newCheckIn) {
      throw new AppError(statusCode.NOT_ACCEPTABLE, "Invalid date range");
    }

    const bookingTransaction = await prisma.$transaction(async (tx) => {
      // check room exists
      const room = await tx.room.findUnique({
        where: { id: roomId },
      });
      if (!room) {
        throw new AppError(statusCode.NOT_FOUND, "Room not found");
      }

      //   check room overlap
      const overlap = await tx.booking.findFirst({
        where: {
          room_id: roomId,
          status: "Confirmed",
          AND: [
            { check_in_date: { lt: newCheckOut } },
            { check_out_date: { gt: newCheckIn } },
          ],
        },
      });
      if (overlap) {
        throw new AppError(statusCode.CONFLICT, "Room not available");
      }

      // calculate nights
      const nights =
        (newCheckOut.getTime() - newCheckIn.getTime()) / (1000 * 60 * 60 * 24);

      // calculate total price
      const totalPrice = Number(room.price_per_night) * nights;

      //  create booking
      const booking = await tx.booking.create({
        data: {
          user_id: userId,
          room_id: roomId,
          hotel_id: roomHotelId.hotel_id,
          check_in_date: newCheckIn,
          check_out_date: newCheckOut,
          guests,
          total_price: totalPrice,
          status: "Confirmed",
        },
      });
      return booking;
    });

    return bookingTransaction;
  }

  static async getBookings(userId: string, status?: BookingStatus) {
    const bookings = await prisma.booking.findMany({
      where: {
        user_id: userId,
        status: status ?? undefined,
      },
    });
    return bookings;
  }
  static async cancelBooking(bookingId: string, userId: string) {
    const cancelBookingTransaction = await prisma.$transaction(async (tx) => {
      // check if booking exists
      const booking = await tx.booking.findUnique({ where: { id: bookingId } });
      if (!booking) {
        throw new AppError(statusCode.NOT_FOUND, "Booking not found");
      }

      // verify the user booking
      if (booking.user_id !== userId) {
        throw new AppError(
          statusCode.FORBIDDEN,
          "Not allowed to cancel this booking",
        );
      }

      // check if already cancelled
      if (booking.status === "Cancelled") {
        throw new AppError(statusCode.BAD_REQUEST, "Booking already cancelled");
      }

      // ensure cancelling is done before 24 hrs
      const now = new Date();
      const checkIn = new Date(booking.check_in_date);
      const hoursUntilCheckIn =
        (checkIn.getTime() - now.getTime()) / (1000 * 60 * 60);
      if (hoursUntilCheckIn < 24) {
        throw new AppError(statusCode.FORBIDDEN, "Booking can't be cancelled");
      }

      // prevent cancelling after checkout
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (booking.check_in_date <= today) {
        throw new AppError(
          statusCode.BAD_REQUEST,
          "Cannot cancel booking after check-in date",
        );
      }

      // cancel booking
      const updatedBooking = await tx.booking.update({
        where: { id: bookingId },
        data: {
          status: "Cancelled",
        },
        select: {
          id: true,
          status: true,
          cancelled_at: true,
        },
      });

      return updatedBooking;
    });
    return cancelBookingTransaction;
  }
}
