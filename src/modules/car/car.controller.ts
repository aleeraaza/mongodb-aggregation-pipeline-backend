import type { Request, Response } from "express";
import { CarService } from "./car.service.js";

export class CarController {
  static async getCars(req: Request, res: Response) {
    const data = await CarService.getCars(req.query);

    res.json(data);
  }

  static async getStats(req: Request, res: Response) {
    const stats = await CarService.getCarStats();

    res.json(stats);
  }

  static async getTopFeatures(req: Request, res: Response) {
    const data = await CarService.getTopFeatures();

    res.json(data);
  }

  static async getServiceCosts(req: Request, res: Response) {
    const data = await CarService.getServiceCosts();

    res.json(data);
  }

  static async expensiveCars(req: Request, res: Response) {
    const price = Number(req.query.price) || 1000000;

    const data = await CarService.expensiveCars(price);

    res.json(data);
  }

  static async ownerLocations(req: Request, res: Response) {
    const data = await CarService.carsByOwnerLocation();

    res.json(data);
  }

  static async cachedCars(req: Request, res: Response) {
    const cars = await CarService.getCars(req.query);

    res.json({
      source: "mongodb",
      data: cars,
    });
  }
}
