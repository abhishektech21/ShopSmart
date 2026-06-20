import express from 'express';
import { comparePrices } from '../controllers/productController.js';

const router = express.Router();

router.get('/compare', comparePrices);

export default router;
