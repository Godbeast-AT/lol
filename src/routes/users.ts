import express from 'express';
import { authenticate } from '../middleware/auth.ts';
import {
  getProfile,
  updateProfile,
  getUserById,
  getUserPurchases,
  getUserSales,
  addFavorite,
  removeFavorite,
  getFavorites
} from '../controllers/userController.ts';

const router = express.Router();

// Profile routes
router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfile);

// Favorites routes
router.get('/favorites', authenticate, getFavorites);
router.post('/favorites/:pdfId', authenticate, addFavorite);
router.delete('/favorites/:pdfId', authenticate, removeFavorite);

// User by ID routes
router.get('/:id', getUserById);
router.get('/:id/purchases', getUserPurchases);
router.get('/:id/sales', getUserSales);

export default router;
