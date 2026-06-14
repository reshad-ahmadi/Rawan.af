import { Router } from "express";
import { carsRouter } from "./carsRoutes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

apiRouter.use("/cars", carsRouter);
