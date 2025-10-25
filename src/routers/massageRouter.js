import express from 'express';
import { sendMessage, getUserMessages } from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/send/:username', sendMessage); 

router.get('/', protect, getUserMessages); 

export default router;