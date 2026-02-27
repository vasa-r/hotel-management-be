import { Router } from "express";
import verifyToken from "../middleware/verify-token";
import ownerOnly from "../middleware/owner-only";
import { validate } from "../middleware/validate";
import { createHotelSchema, createRoomSchema } from "../schemas/hotel-schema";
import { HotelController } from "../controllers/hotel-controller";

const hotelRoute = Router();

hotelRoute.post(
  "/",
  verifyToken,
  ownerOnly,
  validate(createHotelSchema),
  HotelController.createHotel,
);
hotelRoute.post(
  "/:hotelId/rooms",
  verifyToken,
  ownerOnly,
  validate(createRoomSchema),
  HotelController.createRoom,
);

export default hotelRoute;
