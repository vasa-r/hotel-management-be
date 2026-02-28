import z, { positive } from "zod";

export const createHotelSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  city: z.string(),
  country: z.string(),
  amenities: z.array(z.string()).optional(),
});

export type CreateHotel = z.infer<typeof createHotelSchema>;

export const createRoomSchema = z.object({
  roomNumber: z.string(),
  roomType: z.string(),
  pricePerNight: z.coerce.number().positive(),
  maxOccupancy: z.coerce.number().positive(),
});

export type CreateRoom = z.infer<typeof createRoomSchema>;

export const getHotelsSchema = z.object({
  city: z.string().optional(),
  country: z.string().optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
});

export type GetHotels = z.infer<typeof getHotelsSchema>;
