import { Router } from "express";
import {
  createUser,
  listUsers,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

// Admin-only routes
router.post("/", requireAuth, requireAdmin, createUser);
router.get("/", requireAuth, requireAdmin, listUsers);
router.put("/:id", requireAuth, requireAdmin, updateUser);
router.delete("/:id", requireAuth, requireAdmin, deleteUser);

export default router;
