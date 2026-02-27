import { Router } from "express";
import authRoute from "./auth-route";

const v1 = Router();

v1.use("/auth", authRoute);

export default v1;
