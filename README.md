# QA API Automation Portfolio | SuperTest + JavaScript

Projeto de automação de testes de API utilizando **JavaScript**, **Mocha**, **Chai** e **SuperTest**.

O objetivo deste repositório é demonstrar uma estrutura simples e organizada para testes automatizados de APIs REST, cobrindo cenários de leitura, criação, atualização, exclusão e validações de contrato básico.

## Tecnologias utilizadas

- Node.js
- JavaScript
- SuperTest
- Mocha
- Chai
- GitHub Actions

## API utilizada

Os testes utilizam a API pública **JSONPlaceholder**, que disponibiliza endpoints REST para prototipação e testes. A plataforma informa que é uma API fake e confiável para testes, com rotas como `GET /posts`, `POST /posts`, `PUT /posts/1`, `PATCH /posts/1` e `DELETE /posts/1`. citeturn726734search0turn726734search1

## Estrutura do projeto

```bash
qa-api-supertest-js/
├── .github/
│   └── workflows/
│       └── api-tests.yml
├── test/
│   ├── api/
│   │   ├── posts.spec.js
│   │   └── users.spec.js
│   └── support/
│       └── apiClient.js
├── .gitignore
├── package.json
└── README.md
```

## Cenários cobertos

### Posts
- Listar posts
- Buscar post por ID
- Criar post
- Atualizar post com PUT
- Atualizar parcialmente com PATCH
- Excluir post

### Users
- Listar usuários
- Buscar usuário por ID
- Filtrar posts por `userId`

## Boas práticas aplicadas

- Separação entre client de API e arquivos de teste
- Validação de status code
- Validação de headers
- Validação de estrutura de resposta
- Organização por domínio funcional
- Execução automática em CI com GitHub Actions

## Como instalar

```bash
npm install
```

## Como executar os testes

```bash
npm test
```

## Exemplo de resultado esperado

Os testes validam respostas como:
- `200 OK` para consultas
- `201 Created` para criação
- `200 OK` para update
- `200 OK` para delete no JSONPlaceholder

> Observação: o JSONPlaceholder simula operações de escrita. Ou seja, criação, atualização e exclusão são fakeadas para fins de teste e prototipação. citeturn726734search1

## Pipeline

O projeto possui workflow no GitHub Actions para executar os testes automaticamente a cada `push` ou `pull request`.

## Autor

Projeto desenvolvido para fins de portfólio em automação de testes de API.
