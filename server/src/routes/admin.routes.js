import { Router } from "express";
import {
  listUsersAdmin,
  updateUserByAdmin,
  deleteUserByAdmin,
} from "../controllers/users.controller.js";
import {
  listRoles,
  updateRole,
  deleteRole,
} from "../controllers/roles.controller.js";
import { getSettings, updateSettings } from "../controllers/settings.controller.js";
import { listIntegrations } from "../controllers/integrations.controller.js";
import { getReports } from "../controllers/reports.controller.js";

const router = Router();

// ✅ User Management
router.get("/users", listUsersAdmin);
router.put("/users/:id", updateUserByAdmin);
router.delete("/users/:id", deleteUserByAdmin);

// ✅ Roles & Permissions
router.get("/roles", listRoles);
router.put("/roles/:id", updateRole);
router.delete("/roles/:id", deleteRole);

// ✅ Themes & Settings
router.get("/settings", getSettings);
router.put("/settings", updateSettings);

// ✅ Integrations
router.get("/integrations", listIntegrations);

// ✅ Reports
router.get("/reports", getReports);

export default router;
