import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { createPolicy, listPolicies } from "../controllers/policies.controller.js";

const router = Router();

// View policies (any logged-in user)
router.get("/", requireAuth, listPolicies);

// Create policy (admin only)
router.post("/", requireAuth, requireRole("ADMIN"), createPolicy);

export default router;
