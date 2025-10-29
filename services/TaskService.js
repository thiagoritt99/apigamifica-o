import { getListById } from '../repository/ListRepository.js';
import { createTask, getTaskById, getTasksByList, getAllTasksByUser, updateTask, deleteTask, sortTasksByStatus } from '../repository/TaskRepository.js';
import { addPointsToUser } from '../repository/UserRepository.js';

export const createUserTask = async (userId, { title, description, listId, points, status }) => {
  if (!title) { const e = new Error('Título é obrigatório'); e.status = 400; throw e; }
  if (!listId) { const e = new Error('listId é obrigatório'); e.status = 400; throw e; }
  const l = await getListById(listId);
  if (!l || l.userId !== userId) { const e = new Error('Lista inválida'); e.status = 400; throw e; }
  if (points !== undefined && Number(points) < 0) { const e = new Error('Pontuação não pode ser negativa'); e.status = 400; throw e; }
  const task = await createTask({ title, description, listId, userId, points, status });
  return task;
};

export const getTasksForList = async (userId, listId) => {
  const l = await getListById(listId);
  if (!l || l.userId !== userId) { const e = new Error('Lista não encontrada'); e.status = 404; throw e; }
  const items = await getTasksByList({ listId, userId });
  return sortTasksByStatus(items);
};

export const getTaskForUser = async (userId, taskId) => {
  const t = await getTaskById(taskId);
  if (!t || t.userId != userId) { const e = new Error('Tarefa não encontrada'); e.status = 404; throw e; }
  return t;
};

export const getAllUserTasks = async (userId) => {
  const items = await getAllTasksByUser(userId);
  return sortTasksByStatus(items);
};

export const updateUserTask = async (userId, taskId, data) => {
  const t = await getTaskById(taskId);
  if (!t || t.userId != userId) { const e = new Error('Tarefa não encontrada'); e.status = 404; throw e; }
  const previousStatus = t.status;
  const updated = await updateTask(taskId, data);

  // Regra de gamificação: ao concluir, soma pontos UMA vez
  if (previousStatus !== 'concluida' && updated.status === 'concluida' && !updated.awarded) {
    await addPointsToUser(userId, updated.points || 0);
    updated.awarded = true;
  }
  return updated;
};

export const deleteUserTask = async (userId, taskId) => {
  const t = await getTaskById(taskId);
  if (!t || t.userId != userId) { const e = new Error('Tarefa não encontrada'); e.status = 404; throw e; }
  return deleteTask(taskId);
};
