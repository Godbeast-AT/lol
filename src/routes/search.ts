import express from 'express';
import { searchPDFs } from '../controllers/searchController.ts';

const router = express.Router();

router.get('/', searchPDFs);

export default router;
