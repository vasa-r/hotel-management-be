import { Router } from "express";
import authRoute from "./auth-route";
import hotelRoute from "./hotel-route";
import bookingRoute from "./booking-route";
import reviewRoute from "./review-route";

const v1 = Router();

v1.use("/auth", authRoute);
v1.use("/hotels", hotelRoute);
v1.use("/bookings", bookingRoute);
v1.use("/reviews", reviewRoute);

export default v1;
