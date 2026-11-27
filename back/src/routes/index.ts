import { Router } from "express";
import { healthcheckRouter } from "./healthcheck";

export const router = Router();

router.use(healthcheckRouter);

// TODO: importar y montar los routers de rooms, owners, pets, schedules, appointments, walk-ins y reports
// Ejemplo:
// import { appointmentsRouter } from "./appointments";
// router.use("/appointments", appointmentsRouter);
