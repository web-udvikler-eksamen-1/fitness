import express from "express";
import * as classTypesRepositpory from "../controllers/classTypes.controller.js";

const router = express.Router();

router.get("/", classTypesRepositpory.all); // sender en GET til /class_types videre til funktionen og henter alle classtypes

export default router;
