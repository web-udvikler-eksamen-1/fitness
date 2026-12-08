import express from "express";
import * as sesssionsController from "../controllers/sessions.controller.js";

const router = express.Router();

router.get("/", sesssionsController.all); // GET /sessions og /sessions?classTypeId=1: henter alle sessions eller filtrerer på holdtype
router.get("/:id", sesssionsController.byId); // GET /sessions/:id: henter én session
router.get("/:id/bookings", sesssionsController.bookings); // GET /sessions/:id/bookings: viser hvem der har booket

export default router;
