import { Router } from "express";
import authRoute from "./auth-route";
import hotelRoute from "./hotel-route";

const v1 = Router();

v1.use("/auth", authRoute);
v1.use("/hotels", hotelRoute)

export default v1;
