// routes/leave.routes.js
import { Router } from "express";
import { applyLeave, myLeaves, listPendingLeaves, updateLeaveStatus } from "../controllers/leave.controller.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

// Employee routes
router.post("/", requireAuth, applyLeave);
router.get("/", requireAuth, myLeaves);

// Admin routes
router.get("/admin/pending", requireAuth, requireAdmin, listPendingLeaves);
router.put("/admin/:id/status", requireAuth, requireAdmin, updateLeaveStatus);

export default router;
