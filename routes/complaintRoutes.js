import express from 'express';
import { getComplaints, resolveComplaint } from '../controllers/complaintController.js';

const router = express.Router();

router.get('/', getComplaints);
router.patch('/:id/resolve', resolveComplaint);

export default router;
