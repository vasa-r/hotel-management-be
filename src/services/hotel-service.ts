import { Prisma } from "../../generated/prisma/client";
import prisma from "../config/prisma-client";
import type {
  CreateHotel,
  CreateRoom,
  GetHotels,
} from "../schemas/hotel-schema";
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
  static async getHotels(data: GetHotels) {
    const { city, country, minPrice, maxPrice, minRating } = data;

    const where: any = {};

    if (city) {
      where.city = { equals: city, mode: "insensitive" };
    }
    if (country) {
      where.country = { equals: city, mode: "insensitive" };
    }
    if (minRating) {
      where.rating = { gte: minRating };
    }

    const hotels = await prisma.hotel.findMany({
      where: {
        rooms: {
          some: {
            price_per_night:
              minPrice !== undefined || maxPrice !== undefined
                ? {
                    gte: minPrice ?? undefined,
                    lte: maxPrice ?? undefined,
                  }
                : undefined,
          },
        },
        ...where,
      },
      select: {
        id: true,
        name: true,
        description: true,
        city: true,
        country: true,
        amenities: true,
        rating: true,
        total_reviews: true,

        rooms: {
          select: { price_per_night: true },
          orderBy: { price_per_night: "asc" },
          take: 1,
        },
      },
    });

    const formattedData = hotels
      ? hotels.map((hotel) => ({
          id: hotel.id,
          name: hotel.name,
          description: hotel.description,
          city: hotel.city,
          country: hotel.country,
          amenities: hotel.amenities,
          rating: hotel.rating,
          totalReviews: hotel.total_reviews,
          minPricePerNight: Number(hotel.rooms[0]?.price_per_night),
        }))
      : [];

    return formattedData;
  }
  static async getHotel(hotelId: string) {
    if (!hotelId) {
      throw new AppError(statusCode.BAD_REQUEST, "No hotel ID provided");
    }

    const hotel = await prisma.hotel.findUnique({
      where: { id: hotelId },
      select: {
        id: true,
        owner_id: true,
        name: true,
        description: true,
        city: true,
        country: true,
        amenities: true,
        rating: true,
        total_reviews: true,

        rooms: {
          select: {
            id: true,
            room_number: true,
            room_type: true,
            price_per_night: true,
            max_occupancy: true,
          },
        },
      },
    });

    if (!hotel) {
      throw new AppError(statusCode.NOT_FOUND, "No hotel found");
    }

    const formattedData = {
      id: hotel.id,
      ownerId: hotel.owner_id,
      name: hotel.name,
      description: hotel.description,
      city: hotel.city,
      country: hotel.country,
      amenities: hotel.amenities,
      ratings: hotel.rating,
      totalReviews: hotel.total_reviews,
      rooms: hotel.rooms.map((r) => ({
        id: r.id,
        roomNumber: r.room_number,
        roomType: r.room_type,
        pricePerNight: r.price_per_night,
        maxOccupancy: r.max_occupancy,
      })),
    };

    return formattedData;
  }
}
