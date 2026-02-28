import { Router } from "express";
import verifyToken from "../middleware/verify-token";
import customerOnly from "../middleware/customer-only";
import { createBookingSchema } from "../schemas/booking-schema";
import { validate } from "../middleware/validate";
import { BookingController } from "../controllers/booking-controller";

const bookingRoute = Router();

bookingRoute.post(
  "/",
  verifyToken,
  customerOnly,
  validate(createBookingSchema),
  BookingController.createBookng,
);
bookingRoute.get(
  "/",
  verifyToken,
  customerOnly,
  BookingController.getBoookings,
);
bookingRoute.put(
  "/:bookingId/cancel",
  verifyToken,
  customerOnly,
  BookingController.cancelBooking,
);

export default bookingRoute;
