import { Prisma } from "../../generated/prisma/client";
import prisma from "../config/prisma-client";
import type { CreateHotel, CreateRoom } from "../schemas/hotel-schema";
import { statusCode } from "../schemas/types";
import { AppError } from "../utils/error";

export class HotelService {
  static async createHotel({
    name,
    description,
    city,
    country,
    amenities,
    owner,
  }: CreateHotel & { owner: string }) {
    if (!owner) {
      throw new AppError(statusCode.NO_CONTENT, "Owner not present");
    }
    const hotel = await prisma.hotel.create({
      data: {
        name,
        description,
        city,
        country,
        amenities,
        owner_id: owner,
      },
    });

    return hotel;
  }

  static async createRoom({
    roomNumber,
    roomType,
    pricePerNight,
    maxOccupancy,
    hotelId,
  }: CreateRoom & { hotelId: string }) {
    try {
      if (!hotelId) {
        throw new AppError(statusCode.NO_CONTENT, "Hotel ID not present");
      }
      const room = await prisma.room.create({
        data: {
          room_number: roomNumber,
          room_type: roomType,
          price_per_night: pricePerNight,
          max_occupancy: maxOccupancy,
          hotel_id: hotelId,
        },
      });

      return room;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          throw new AppError(
            statusCode.CONFLICT,
            "Room number already exists.",
          );
        }

        if (error.code === "P2003") {
          throw new AppError(
            statusCode.BAD_REQUEST,
            "Invalid hotel reference.",
          );
        }
      }

      throw error;
    }
  }
}
