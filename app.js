import express from 'express';

import authRoutes from './routes/AuthRoutes.js';
import userRoutes from './routes/UserRoutes.js';
import listRoutes from './routes/ListRoutes.js';
import taskRoutes from './routes/TaskRoutes.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ ok: true, name: 'API Gamificação de Tarefas' });
});

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/lists', listRoutes);
app.use('/tasks', taskRoutes);

// Tratamento de 404
app.use((req, res) => {
  res.status(404).json({ message: 'Rota não encontrada' });
});

// Tratamento central de erros
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Erro interno do servidor' });
});

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}

export default app;
