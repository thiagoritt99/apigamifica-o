import { Router } from 'express';
import { create, list, byId, update, remove, tasksOfList } from '../controller/ListController.js';
import { authMiddleware } from '../middleware/AuthMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', create);
router.get('/', list);
router.get('/:id', byId);
router.put('/:id', update);
router.delete('/:id', remove);

// tarefas de uma lista, ordenadas por status
router.get('/:id/tasks', tasksOfList);

export default router;
