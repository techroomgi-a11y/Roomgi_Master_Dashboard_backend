import express from 'express';
import { getRooms, createRoom } from '../controllers/roomController.js';

const router = express.Router();

router.route('/')
  .get(getRooms)
  .post(createRoom);

export default router;
