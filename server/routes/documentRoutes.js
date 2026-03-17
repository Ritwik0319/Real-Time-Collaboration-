import express from 'express';
import { createDocument, getTeamDocuments, getDocumentById } from '../controllers/documentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/create', protect, createDocument);
router.get('/team/:teamId', protect, getTeamDocuments);
router.get('/:id', protect, getDocumentById);

export default router;
