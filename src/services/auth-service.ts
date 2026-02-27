import type { User } from "../../generated/prisma/client";
import jwt, { JsonWebTokenError, type SignOptions } from "jsonwebtoken";
import { envConfig } from "../config/config-env";
import prisma from "../config/prisma-client";
import type { LoginInput, SignupInput } from "../schemas/auth-schema";
import { statusCode, type JwtPayloadWithUser } from "../schemas/types";
import { AppError } from "../utils/error";
import logger from "../logger/logger";

export class AuthService {
  private static readonly JWT_SECRET = envConfig.jwt.secret;
  private static readonly JWT_EXPIRES_IN = envConfig.jwt
    .expiresIn as SignOptions["expiresIn"];

  // signup
  static async signup({
    name,
    email,
    password,
    role = "Customer",
    phone,
  }: SignupInput) {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new AppError(
        statusCode.CONFLICT,
        "User with this email already exists",
      );
    }

    const hashedPassword = await Bun.password.hash(password);
    logger.info(`Hashed password for ${email}: ${hashedPassword}`);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        phone,
      },
    });

    // const token = this.generateToken(user);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      //   token,
    };
  }

  //   login
  static async login({ email, password }: LoginInput) {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });
    if (!user) {
      throw new AppError(statusCode.UNAUTHORIZED, "Invalid email or password");
    }

    const isPasswordValid = await Bun.password.verify(password, user.password);
    if (!isPasswordValid) {
      throw new AppError(statusCode.UNAUTHORIZED, "Invalid email or password");
    }

    const token = this.generateToken(user);

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  //   generate token
  static generateToken(user: User) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      this.JWT_SECRET,
      { expiresIn: this.JWT_EXPIRES_IN },
    );
  }

  //   verify token
  static verifyValidToken(token: string) {
    try {
      const decoded = jwt.verify(token, this.JWT_SECRET) as JwtPayloadWithUser;
      return decoded;
    } catch (error) {
      if (error instanceof JsonWebTokenError) {
        console.log({ error });
        if (error.message.includes("jwt expired")) {
          throw new AppError(
            statusCode.UNAUTHORIZED,
            "Session expired. Login again",
          );
        }
      }
      throw new AppError(statusCode.UNAUTHORIZED, "UNAUTHORIZED");
    }
  }
}
