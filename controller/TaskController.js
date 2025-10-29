import { createUserTask, getAllUserTasks, getTaskForUser, updateUserTask, deleteUserTask } from '../services/TaskService.js';

export const create = async (req, res) => {
  try {
    const t = await createUserTask(req.userId, req.body);
    return res.status(201).json(t);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const listAll = async (req, res) => {
  try {
    const items = await getAllUserTasks(req.userId);
    return res.json(items);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const byId = async (req, res) => {
  try {
    const t = await getTaskForUser(req.userId, req.params.id);
    return res.json(t);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const update = async (req, res) => {
  try {
    const t = await updateUserTask(req.userId, req.params.id, req.body);
    return res.json(t);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteUserTask(req.userId, req.params.id);
    return res.status(204).send();
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};
