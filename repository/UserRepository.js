import { users } from '../database/index.js';

export const getUserById = async (id) => {
  const user = users.find(u => u.id === id);
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
};

export const addPointsToUser = async (id, points) => {
  const user = users.find(u => u.id === id);
  if (!user) return null;
  user.totalPoints += points;
  const { password, ...safe } = user;
  return safe;
};
