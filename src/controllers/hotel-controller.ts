import type { NextFunction, Request, Response } from "express";
import { HotelService } from "../services/hotel-service";
import { statusCode } from "../schemas/types";
import { successRes } from "../utils/response-structure";
import { getHotelsSchema } from "../schemas/hotel-schema";

export class HotelController {
  static async createHotel(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const owner = req.user?.id;

      const hotel = await HotelService.createHotel({ ...data, owner });

      res.status(statusCode.CREATED).json(successRes("Hotel created", hotel));
    } catch (error) {
      next(error);
    }
  }
  static async createRoom(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const hotelId = req.params["hotelId"];

      const room = await HotelService.createRoom({ ...data, hotelId });

      res.status(statusCode.CREATED).json(successRes("Room created", room));
    } catch (error) {
      next(error);
    }
  }
  static async getHotels(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.query;

      const parsed = getHotelsSchema.parse(data);

      const hotels = await HotelService.getHotels({ ...parsed });

      res
        .status(statusCode.CREATED)
        .json(successRes("Available hotels", hotels));
    } catch (error) {
      next(error);
    }
  }
  static async getHotel(req: Request, res: Response, next: NextFunction) {
    try {
      const hotelId = req.params["hotelId"] as string;

      const hotel = await HotelService.getHotel(hotelId);

      res.status(statusCode.CREATED).json(successRes("Asked hotel", hotel));
    } catch (error) {
      next(error);
    }
  }
}
