import type { FastifyPluginAsync } from "fastify";
import {
  AFGHAN_PROVINCES,
  CAR_STATUSES,
  DEFAULT_CURRENCY,
  FUEL_TYPES,
  TRANSMISSION_TYPES,
} from "../constants/afghanistan.js";

export const metaRoutes: FastifyPluginAsync = async (app) => {
  app.get("/meta", async () => ({
    name: "Rawan.Af",
    description: "Afghanistan car marketplace API",
    currency: DEFAULT_CURRENCY,
    provinces: AFGHAN_PROVINCES,
    fuelTypes: FUEL_TYPES,
    transmissionTypes: TRANSMISSION_TYPES,
    carStatuses: CAR_STATUSES,
  }));
};
