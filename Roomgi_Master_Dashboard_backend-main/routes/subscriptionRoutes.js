import express from 'express';
import { getSubscriptions } from '../controllers/subscriptionController.js';

const router = express.Router();

router.get('/', getSubscriptions);

export default router;
