import express from 'express';
import { createTask, getTeamTasks, updateTask } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/create', protect, createTask);
router.get('/:teamId', protect, getTeamTasks);
router.put('/:taskId', protect, updateTask);

export default router;
