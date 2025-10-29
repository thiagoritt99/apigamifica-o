import { users } from '../database/index.js';
import { v4 as uuid } from 'uuid';

export const findUserByEmail = async (email) => {
  return users.find(u => u.email === email);
};

export const createUser = async (name, email, password) => {
  const user = { id: uuid(), name, email, password, totalPoints: 0 };
  users.push(user);
  return user;
};
