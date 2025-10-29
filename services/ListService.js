import { createList, getListsByUser, getListById, updateList, deleteList } from '../repository/ListRepository.js';

export const createTaskList = async (userId, name) => {
  if (!name) {
    const e = new Error('Nome da lista é obrigatório');
    e.status = 400;
    throw e;
  }
  return createList({ name, userId });
};

export const getUserLists = async (userId) => getListsByUser(userId);

export const getUserListById = async (userId, listId) => {
  const l = await getListById(listId);
  if (!l || l.userId !== userId) {
    const e = new Error('Lista não encontrada');
    e.status = 404;
    throw e;
  }
  return l;
};

export const updateUserList = async (userId, listId, data) => {
  const l = await getListById(listId);
  if (!l || l.userId !== userId) {
    const e = new Error('Lista não encontrada');
    e.status = 404;
    throw e;
  }
  return updateList(listId, data);
};

export const deleteUserList = async (userId, listId) => {
  const l = await getListById(listId);
  if (!l || l.userId !== userId) {
    const e = new Error('Lista não encontrada');
    e.status = 404;
    throw e;
  }
  await deleteList(listId);
  return true;
};
