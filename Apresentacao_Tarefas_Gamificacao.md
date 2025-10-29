# Tarefas com Gamificação — Apresentação

**Aluno:** *[Seu Nome]*  
**Disciplina:** *[Nome da Disciplina]*  
**Data:** *[Data]*

---

## Problema e Objetivos
- Organizar tarefas por listas para cada usuário.
- Introduzir gamificação: somar pontos quando uma tarefa é concluída pela primeira vez.
- Garantir segurança: cada usuário acessa apenas seus próprios dados.
- Entregar API RESTful com CRUD, testes e versionamento.

---

## Arquitetura (Camadas)
- **Routes** → **Controllers** → **Services** → **Database (in-memory)**  
- **Middleware** de autenticação (JWT) e validação (express-validator).
- **Testes** com Jest + Supertest.
- **CI** com GitHub Actions.

---

## Entidades
- **Usuário**: `id`, `nomeCompleto`, `email`, `senhaHash`, `totalPontos` (inicia em 0).
- **Lista**: `id`, `nome`, `userId`.
- **Tarefa**: `id`, `titulo`, `descricao`, `listaId`, `pontuacao`, `status` (`pendente|andamento|concluida`).

---

## Regra de Negócio — Gamificação
> Ao **concluir** uma tarefa **pela primeira vez**, soma-se `pontuacao` ao `totalPontos` do usuário.  
- Impede contagem duplicada com flag interna `counted`.
- Se a tarefa já nasce `concluida`, soma no momento da criação.

---

## Ordenação e Visualização
- Listagem de tarefas **ordenadas por status**: pendente → andamento → concluida.
- Endpoint para visão agregada por usuário: `/users/me/tarefas`.

---

## Endpoints (Resumo)
- **Auth**: `POST /auth/register`, `POST /auth/login`  
- **User**: `GET /users/me`, `GET /users/me/tarefas`  
- **Listas**: `POST/GET/GET:id/PUT:id/DELETE:id`, `GET /listas/:id/tarefas`  
- **Tarefas**: `POST/GET:id/PUT:id/DELETE:id`

---

## Erros e Validações
- `400` campos inválidos (express-validator).
- `401` sem token / token inválido.
- `404` recurso não encontrado ou não pertence ao usuário.
- `409` e-mail já cadastrado.
- `201/200/204` para criação/sucesso/remoção.

---

## Testes (Jest + Supertest)
- Auth: registro e login.
- Listas: CRUD completo e cascata de exclusão de tarefas.
- Tarefas: regra de gamificação, ordenação por status, autorização entre usuários.
- Cobertura: `npm run coverage`.

---

## CI (GitHub Actions)
- Executa `npm test` e `npm run coverage` em cada push/PR.
- Garante qualidade antes de mergear.

---

## Demonstração (Roteiro)
1. Registrar e logar.
2. Criar lista e tarefa.
3. Marcar tarefa como `concluida` e mostrar `totalPontos` aumentando.
4. Listar tarefas ordenadas por status.
5. Tentar acessar dados de outro usuário (retorno 404/401).

---

## Atendendo aos Critérios do Professor
- **Conceito C:** apresentação clara, CRUD em memória, API RESTful, testes, Git/GitHub.
- **Conceito B:** duas entidades simultaneamente (tarefa afeta usuário), múltiplas camadas, validações/erros, modelagem e status adequados, Git caprichado e README.

---

## Próximos Passos (Evoluções)
- Persistência em banco (PostgreSQL/Mongo).
- Refresh token/expiração configurável.
- Pontuações por nível/badges.
- Paginação e filtros.
