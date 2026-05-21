import { Router } from "express";
import { CarController } from "./car.controller.js";

const router = Router();

router.get("/", CarController.getCars);

router.get("/stats", CarController.getStats);

router.get("/features", CarController.getTopFeatures);

router.get("/service-costs", CarController.getServiceCosts);

router.get("/expensive", CarController.expensiveCars);

router.get("/owner-locations", CarController.ownerLocations);

router.get("/cached", CarController.cachedCars);

export default router;
