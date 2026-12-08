import express from "express";
import * as instructorsController from "../controllers/instructors.controller.js";

const router = express.Router();

router.get("/", instructorsController.all); //sender get til /instructors videre til funktionen der henter alle instruktører
router.get("/:id", instructorsController.byId); //sender get til /instructors/:id videre til funktionen der henter én instruktør med kvalifikationer

export default router;
