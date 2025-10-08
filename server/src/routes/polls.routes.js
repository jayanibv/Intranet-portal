import { Router } from 'express';
import { listPolls, createPoll, votePoll } from '../controllers/polls.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAuth, listPolls);
router.post('/', requireAuth, requireRole('COMMS','ADMIN','LEADERSHIP'), createPoll);
router.post('/:id/vote', requireAuth, votePoll);
export default router;
