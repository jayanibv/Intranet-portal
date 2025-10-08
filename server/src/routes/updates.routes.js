import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  listUpdates,
  createUpdate,
  updateUpdate,
  deleteUpdate,
} from "../controllers/updates.controller.js";

const router = Router();

router.get("/", requireAuth, listUpdates);
router.post("/", requireAuth, createUpdate);
router.patch("/:id", requireAuth, updateUpdate);
router.delete("/:id", requireAuth, deleteUpdate);

export default router;
