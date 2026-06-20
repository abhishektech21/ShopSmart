import express from 'express';
import { getAlerts, addAlert, removeAlert } from '../controllers/alertController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getAlerts);
router.route('/add').post(protect, addAlert);
router.route('/:id').delete(protect, removeAlert);

export default router;
