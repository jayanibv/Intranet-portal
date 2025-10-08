import { Router } from 'express';
import { listNews, createNews, updateNews, deleteNews } from '../controllers/news.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAuth, listNews);
router.post('/', requireAuth, requireRole('COMMS','ADMIN','LEADERSHIP'), createNews);
router.put('/:id', requireAuth, requireRole('COMMS','ADMIN','LEADERSHIP'), updateNews);
router.delete('/:id', requireAuth, requireRole('COMMS','ADMIN'), deleteNews);
export default router;
