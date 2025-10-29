import { tasks } from '../database/index.js';
import { v4 as uuid } from 'uuid';

const normalizeStatus = (s) => {
  if (!s) return 'pendente';
  const map = {
    'pendente': 'pendente',
    'andamento': 'andamento',
    'em_andamento': 'andamento',
    'em-andamento': 'andamento',
    'concluida': 'concluida',
    'concluída': 'concluida',
    'concluido': 'concluida',
    'concluído': 'concluida'
  };
  return map[String(s).toLowerCase()] || 'pendente';
};

export const createTask = async ({ title, description, listId, userId, points, status }) => {
  const task = {
    id: uuid(),
    title,
    description: description || '',
    listId,
    userId,
    points: Number(points) || 0,
    status: normalizeStatus(status),
    awarded: false
  };
  tasks.push(task);
  return task;
};

export const getTaskById = async (id) => tasks.find(t => t.id === id);

export const getTasksByList = async ({ listId, userId }) =>
  tasks.filter(t => t.listId === listId && t.userId === userId);

export const getAllTasksByUser = async (userId) =>
  tasks.filter(t => t.userId === userId);

export const updateTask = async (id, { title, description, points, status }) => {
  const t = tasks.find(x => x.id === id);
  if (!t) return null;
  if (title !== undefined) t.title = title;
  if (description !== undefined) t.description = description;
  if (points !== undefined) t.points = Number(points);
  if (status !== undefined) t.status = normalizeStatus(status);
  return t;
};

export const deleteTask = async (id) => {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
};

export const statusOrder = { 'pendente': 1, 'andamento': 2, 'concluida': 3 };

export const sortTasksByStatus = (arr) => {
  return [...arr].sort((a, b) => {
    const orderA = statusOrder[a.status] || 99;
    const orderB = statusOrder[b.status] || 99;
    if (orderA !== orderB) return orderA - orderB;
    return a.title.localeCompare(b.title);
  });
};
