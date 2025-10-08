// routes/helpdesk.routes.js
import { Router } from "express";
import { requireAuth, requireRole, requireAdmin } from "../middleware/auth.js";
import { createTicket, getMyTickets, getAllTickets, updateTicket } from "../controllers/helpdesk.controller.js";

const router = Router();

// Users
router.post("/", requireAuth, createTicket);
router.get("/mine", requireAuth, getMyTickets);

// Admin
router.get("/", requireAuth, requireAdmin, getAllTickets);
router.patch("/:id", requireAuth, requireAdmin, updateTicket);

export default router;
