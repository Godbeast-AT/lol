import express from 'express';
import { register, login, googleLogin } from '../controllers/authController.ts';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);

export default router;
