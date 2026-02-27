import type { NextFunction, Request, Response } from "express";
import { HotelService } from "../services/hotel-service";
import { statusCode } from "../schemas/types";
import { successRes } from "../utils/response-structure";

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
      console.log({ hotelId });

      const room = await HotelService.createRoom({ ...data, hotelId });

      res.status(statusCode.CREATED).json(successRes("Room created", room));
    } catch (error) {
      next(error);
    }
  }
}
