// routes/events.routes.js
import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { getEvents, createEvent } from "../controllers/calendar.controller.js";

const router = Router();

// GET events (any logged-in user)
router.get("/", requireAuth, getEvents);

// POST event (only admin)
router.post("/", requireAuth, requireAdmin, createEvent);

export default router;
