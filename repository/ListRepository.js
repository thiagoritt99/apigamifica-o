import { taskLists, tasks } from '../database/index.js';
import { v4 as uuid } from 'uuid';

export const createList = async ({ name, userId }) => {
  const list = { id: uuid(), name, userId };
  taskLists.push(list);
  return list;
};

export const getListsByUser = async (userId) => taskLists.filter(l => l.userId === userId);

export const getListById = async (id) => taskLists.find(l => l.id === id);

export const updateList = async (id, { name }) => {
  const l = taskLists.find(x => x.id === id);
  if (!l) return null;
  if (name !== undefined) l.name = name;
  return l;
};

export const deleteList = async (id) => {
  const idx = taskLists.findIndex(l => l.id === id);
  if (idx === -1) return false;
  // remove tasks belonging to the list
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].listId === id) tasks.splice(i, 1);
  }
  taskLists.splice(idx, 1);
  return true;
};
