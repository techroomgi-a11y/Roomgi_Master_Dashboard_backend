import express from 'express';
import { getAllUsers, blockUser, createUser, unblockUser, suspendUser, unsuspendUser, getPropertyOwners } from '../controllers/userController.js';

const router = express.Router();
router.post('/', createUser);
router.get('/', getAllUsers);
router.get('/owners', getPropertyOwners);
router.patch('/:id/block', blockUser);
router.patch('/:id/unblock', unblockUser);  
router.patch('/:id/suspend', suspendUser); 
router.patch('/:id/unsuspend', unsuspendUser); 

export default router;
