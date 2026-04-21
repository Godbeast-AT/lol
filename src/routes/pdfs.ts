import express from 'express';
import { authenticate } from '../middleware/auth.ts';
import { upload } from '../middleware/upload.ts';
import {
  getAllPDFs,
  getPDFById,
  uploadPDF
} from '../controllers/pdfController.ts';

const router = express.Router();

router.get('/', getAllPDFs);
router.get('/:id', getPDFById);
router.post('/upload', authenticate, upload.single('file'), uploadPDF);

export default router;
