import { Router } from "express";
import { healthcheckRouter } from "./healthcheck";

export const router = Router();

router.use(healthcheckRouter);

// TODO: importar y montar los routers de rooms, owners, pets, rates, appointments, visits y reports
// Ejemplo:
// import { petsRouter } from "./pets";
// router.use("/pets", petsRouter);
