import z from "zod";

export const createReviewSchema = z.object({
  bookingId: z.string().min(1),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(1),
});

export type CreateReview = z.infer<typeof createReviewSchema>;
