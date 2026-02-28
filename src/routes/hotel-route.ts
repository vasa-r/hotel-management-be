import { Router } from "express";
import verifyToken from "../middleware/verify-token";
import ownerOnly from "../middleware/owner-only";
import { validate } from "../middleware/validate";
import { HotelController } from "../controllers/hotel-controller";
import {
  createHotelSchema,
  createRoomSchema,
  getHotelsSchema,
} from "../schemas/hotel-schema";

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
hotelRoute.get(
  "/",
  verifyToken,
  // validate(getHotelsSchema),
  HotelController.getHotels,
);
hotelRoute.get("/:hotelId", verifyToken, HotelController.getHotel);
export default hotelRoute;
