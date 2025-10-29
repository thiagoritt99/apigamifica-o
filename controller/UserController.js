import { getProfile } from '../services/UserService.js';

export const me = async (req, res) => {
  try {
    const user = await getProfile(req.userId);
    return res.json(user);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
  }
};
