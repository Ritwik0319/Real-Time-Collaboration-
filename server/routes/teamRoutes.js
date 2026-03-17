import express from 'express';
import { createTeam, addMember, getTeam, getUserTeams } from '../controllers/teamController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/create', protect, createTeam);
router.post('/add-member', protect, addMember);
router.get('/', protect, getUserTeams);
router.get('/:teamId', protect, getTeam);

export default router;
