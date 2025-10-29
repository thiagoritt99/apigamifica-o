import { Router } from 'express';
import { me } from '../controller/UserController.js';
import { authMiddleware } from '../middleware/AuthMiddleware.js';

const router = Router();
router.get('/me', authMiddleware, me);
export default router;
