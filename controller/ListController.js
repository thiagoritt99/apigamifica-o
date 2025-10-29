import { createTaskList, getUserLists, getUserListById, updateUserList, deleteUserList } from '../services/ListService.js';
import { getTasksForList } from '../services/TaskService.js';

export const create = async (req, res) => {
  try {
    const l = await createTaskList(req.userId, req.body.name);
    return res.status(201).json(l);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const list = async (req, res) => {
  try {
    const lists = await getUserLists(req.userId);
    return res.json(lists);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const byId = async (req, res) => {
  try {
    const l = await getUserListById(req.userId, req.params.id);
    return res.json(l);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const update = async (req, res) => {
  try {
    const l = await updateUserList(req.userId, req.params.id, { name: req.body.name });
    return res.json(l);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteUserList(req.userId, req.params.id);
    return res.status(204).send();
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};

export const tasksOfList = async (req, res) => {
  try {
    const items = await getTasksForList(req.userId, req.params.id);
    return res.json(items);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};
