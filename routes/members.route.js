import express from "express";
import * as membersController from "../controllers/members.controller.js";

const router = express.Router();

// GET /members - alle medlemmer
router.get("/", membersController.all);

// GET /members/:id - ét medlem
router.get("/:id", membersController.byId);

// GET /members/:id/bookings - alle bookinger for ét medlem
router.get("/:id/bookings", membersController.bookingsByMemberId);

// PUT /members/:id - ret email og telefon
router.put("/:id", membersController.update);

// DELETE /members/:id - slet et medlem
router.delete("/:id", membersController.remove);

export default router;
