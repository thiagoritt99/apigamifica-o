import { getUserById } from '../repository/UserRepository.js';

export const getProfile = async (userId) => {
  const user = await getUserById(userId);
  if (!user) {
    const err = new Error('Usuário não encontrado');
    err.status = 404;
    throw err;
  }
  return user;
};
