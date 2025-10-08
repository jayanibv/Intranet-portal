import { Router } from 'express';
import { login, register, ssoCallback } from '../controllers/auth.controller.js';
import { requireAuth } from "../middleware/auth.js";
import { me } from "../controllers/auth.controller.js";

const router = Router();

// Register (keep for dev/testing – restrict in prod)
router.post('/register', register);

// Login (email/password)
router.post('/login', login);

// OIDC callback placeholder
router.get('/sso/callback', ssoCallback);
router.get("/me", requireAuth, me);

export default router;
