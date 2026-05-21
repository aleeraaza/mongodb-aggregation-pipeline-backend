import express from "express";
import cors from "cors";
import { limiter } from "./middleware/rate-limit.js";
import morgan from "morgan";
import carRoutes from "../src/modules/car/car.route.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.use(limiter);

app.use("/api/cars", carRoutes);

export default app;
