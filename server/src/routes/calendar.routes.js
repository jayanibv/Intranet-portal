// routes/calendar.routes.js
import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { listEvents, createEvent } from "../controllers/calendar.controller.js";

const router = Router();

router.get("/", requireAuth, listEvents);
router.post("/", requireAuth, requireAdmin, createEvent);

export default router;
