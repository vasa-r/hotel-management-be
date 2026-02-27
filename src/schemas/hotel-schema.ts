import z from "zod";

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
