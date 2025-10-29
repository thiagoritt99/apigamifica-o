import { Router } from 'express';
import { create, listAll, byId, update, remove } from '../controller/TaskController.js';
import { authMiddleware } from '../middleware/AuthMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', create);
router.get('/', listAll);
router.get('/:id', byId);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;
