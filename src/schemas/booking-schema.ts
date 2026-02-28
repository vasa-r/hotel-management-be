import z from "zod";

export const createBookingSchema = z.object({
  roomId: z.string().min(1),
  checkInDate: z.string().min(1),
  checkOutDate: z.string().min(1),
  guests: z.coerce.number().min(1),
});

export type CreateBooking = z.infer<typeof createBookingSchema>;
