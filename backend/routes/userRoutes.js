import express from 'express';
import { register, login, getMe } from '../controllers/authControllers.js';
import { protect } from '../utils/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe); // protected

export default router;
