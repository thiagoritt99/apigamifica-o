# API de Tarefas com Gamificação (Node + Express)

Este projeto atende aos requisitos do **Conceito C** e **Conceito B**, conforme especificado.

## Conceito C
- Apresentação de forma clara (para o professor);
- API RESTfull realizando o CRUD simples funcionando de forma correta em memória;
- Testes das APIs corretamente;
- Utilização de um sistema de controle de versão (ex: Git) e de um ambiente de colaboração e gerenciamento de código baseado nesse controle de versão (ex: GitHub, Bitbucket).

## Conceito B
- Realizar as tarefas para alcançar o conceito C;
- Realizar um CRUD que manipule duas entidades simultaneamente na aplicação como um todo (utilizando REST de forma correta e adequada);
- Utilização do Git e GitHub de maneira caprichada, criando um readme apropriado, trabalhando com múltiplos commits.
- Desenvolvimento com múltiplas camadas, tratando validações (campos), erros e exceções.
- Modelagem apropriada da API - retorno dos status corretos (inclusive dos erros).

---

## O que a API faz

- **Usuário**: cadastro, login (JWT simples), perfil (com `totalPontos` iniciando em 0 e não editável pelo cliente).
- **Lista de Tarefas**: CRUD por usuário.
- **Tarefa**: CRUD com `titulo`, `descricao`, `listaId`, `pontuacao (>=0)`, `status (pendente|andamento|concluida)`.
- **Regra de Gamificação**: primeira transição da tarefa para `concluida` soma `pontuacao` a `totalPontos` do usuário.
- **Visualização ordenada**: tarefas por lista em ordem `pendente → andamento → concluida`.
- **Autorização**: usuário só acessa recursos dele.

## Como rodar
```bash
npm install
npm run dev   # ou npm start
# Servidor: http://localhost:3000
```

## Testes
```bash
npm test
```

## Endpoints (resumo)
- `POST /auth/register` • `POST /auth/login`
- `GET /users/me` • `GET /users/me/tarefas`
- `POST|GET|GET:id|PUT:id|DELETE:id /listas`
- `POST|GET:id|PUT:id|DELETE:id /tarefas`
- `GET /listas/:id/tarefas` (ordenado por status)

## Estrutura
```
app.js
controller/  routes/  services/  database/  middleware/  utils/  tests/
```
- **Validações** com `express-validator`.
- **Erros** com mensagens e status corretos.
- **Ordenação por status** em `utils/statusOrder.js`.
