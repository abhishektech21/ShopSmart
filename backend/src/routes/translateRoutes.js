import express from 'express';
import { translateText } from '../controllers/translateController.js';

const router = express.Router();

router.post('/text', translateText);

export default router;
