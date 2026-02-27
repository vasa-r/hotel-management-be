import { Router } from "express";
import { validate } from "../middleware/validate";
import { loginSchema, signupSchema } from "../schemas/auth-schema";
import { AuthController } from "../controllers/auth-controller";

const authRoute = Router();

authRoute.post("/signup", validate(signupSchema), AuthController.signup);
authRoute.post("/login", validate(loginSchema), AuthController.login);

export default authRoute;
