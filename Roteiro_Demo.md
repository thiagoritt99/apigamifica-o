# Roteiro de Demo (Insomnia/cURL)

## 1) Registro e Login
- `POST /auth/register` → cria usuário (totalPontos = 0)
- `POST /auth/login` → copie o `token`

## 2) Criar Lista e Tarefa
- `POST /listas` (use Bearer token) → guarde `listaId`
- `POST /tarefas` com `{ titulo, listaId, pontuacao: 10 }` → guarde `tarefaId`

## 3) Concluir Tarefa (Gamificação)
- `PUT /tarefas/{{tarefaId}}` com `{ "status": "concluida" }`
- `GET /users/me` → `totalPontos` deve ser `10`

## 4) Ordenação por Status
- Criar 3 tarefas com status variados e listar `GET /listas/{{listaId}}/tarefas`
- Ordem esperada: pendente → andamento → concluida

## 5) Autorização
- Criar **usuário B**, tentar acessar recursos do **usuário A** → deve retornar `404` (ou `401` se sem token)

## 6) Testes Automatizados
```bash
npm test
npm run coverage
```

## 7) GitHub Actions (CI)
- Push no GitHub → ver workflow **CI - Node (Jest)** passando.
