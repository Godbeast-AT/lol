import express from 'express';
import { authenticate } from '../middleware/auth.ts';
import { createOrder, verifyPayment } from '../controllers/paymentController.ts';

const router = express.Router();

router.post('/create-order', authenticate, createOrder);
router.post('/verify', authenticate, verifyPayment);

export default router;
