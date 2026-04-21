import express from 'express';
import { authenticate } from '../middleware/auth.ts';
import { addReview, getReviewsByPDF } from '../controllers/reviewController.ts';

const router = express.Router();

router.get('/:pdfId', getReviewsByPDF);
router.post('/', authenticate, addReview);

export default router;
