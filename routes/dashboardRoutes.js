import express from 'express';
import { getDashboardStats, getSystemHealth } from '../controllers/dashboardController.js';
import { globalSearch } from '../controllers/searchController.js';

const router = express.Router();

router.get('/dashboard', getDashboardStats);
router.get('/system-health', getSystemHealth);
router.get('/search', globalSearch);

export default router;
