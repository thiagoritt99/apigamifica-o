import jwt from 'jsonwebtoken';
import { findUserByEmail, createUser } from '../repository/AuthRepository.js';

class AuthError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export const registerUser = async (name, email, password) => {
  if (!name || !email || !password) throw new AuthError('Campos obrigatórios ausentes', 400);
  const exists = await findUserByEmail(email);
  if (exists) throw new AuthError('Email já cadastrado', 409);
  const user = await createUser(name, email, password);
  const token = generateToken(user);
  return { user: safeUser(user), token };
};

export const loginUser = async (email, password) => {
  if (!email || !password) throw new AuthError('Email e senha são obrigatórios', 400);
  const user = await findUserByEmail(email);
  if (!user || user.password !== password) throw new AuthError('Credenciais inválidas', 401);
  const token = generateToken(user);
  return { user: safeUser(user), token };
};

function generateToken(user) {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '2h' });
}

function safeUser(u) {
  const { password, ...rest } = u;
  return rest;
}
