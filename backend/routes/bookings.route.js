import express from "express";
import * as bookingsController from "../controllers/bookings.controller.js";

const router = express.Router();

router.get("/", bookingsController.all); // sender en GET til /bookings videre til funktionen og henter alle classtypes
router.get("/:id", bookingsController.byId); // sender en GET til /bookings/:id videre til funktionen der henter én booking
router.post("/", bookingsController.create); // sender en POST til /bookings/:id videre til funktionen der opretter en ny booking
router.patch("/:id/cancel", bookingsController.cancel); // sender en PATCH til /bookings/:id/cancel videre til funktionen der aflyser en booking

export default router;
