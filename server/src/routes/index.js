import { Router } from 'express';
import authRoutes from './auth.routes.js';
import usersRoutes from './user.routes.js';
import newsRoutes from './news.routes.js';
import pollsRoutes from './polls.routes.js';
import leaveRoutes from './leave.routes.js';
import helpdeskRoutes from './helpdesk.routes.js';
import calendarRoutes from "./calendar.routes.js";
import blogsRoutes from "./blogs.routes.js";
import policiesRoutes from "./policies.routes.js";
import updatesRoutes from "./updates.routes.js";

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/news', newsRoutes);
router.use('/polls', pollsRoutes);
router.use('/leave', leaveRoutes);
router.use('/helpdesk', helpdeskRoutes);
router.use("/calendar", calendarRoutes);
router.use("/blogs", blogsRoutes);
router.use("/policies", policiesRoutes);
router.use("/updates", updatesRoutes);

export default router;
