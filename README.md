# API Client de Carros

CRUD completo de carros consumindo a API do [mockapi.io](https://mockapi.io), construído com **Next.js**, **TypeScript**, **Tailwind CSS** e **shadcn/ui**.

O recurso `carro` possui os campos `id`, `marca` e `modelo`.

## Links

- **Produção:** https://api-client-carros.vercel.app
- **Repositório:** https://github.com/GustavoBudant/api-client-carros
- **API (mockapi.io):** https://6b0f00d59c7de9cee4072361.mockapi.io/carros

## Funcionalidades

- Listagem dos carros cadastrados (com estado de carregamento e erro);
- Cadastro de um novo carro em modal, com validação dos campos;
- Edição de um carro existente;
- Exclusão com confirmação;
- Feedback das operações via toast.

## Stack

| Tecnologia   | Uso                                  |
| ------------ | ------------------------------------ |
| Next.js 16   | App Router, Server e Client Components |
| TypeScript   | Tipagem da aplicação e do cliente de API |
| Tailwind CSS | Estilização                          |
| shadcn/ui    | Componentes de interface             |
| Sonner       | Notificações (toasts)                |

## API

A aplicação consome um recurso do mockapi.io no formato:

```
https://<seu-projeto>.mockapi.io/api/v1/carros
```

| Operação | Método   | Endpoint         | Corpo enviado          |
| -------- | -------- | ---------------- | ---------------------- |
| Listar   | `GET`    | `/carros`        | —                      |
| Criar    | `POST`   | `/carros`        | `{ "marca", "modelo" }` |
| Alterar  | `PUT`    | `/carros/:id`    | `{ "marca", "modelo" }` |
| Excluir  | `DELETE` | `/carros/:id`    | —                      |

## Como rodar localmente

Pré-requisitos: Node.js 20+ e npm.

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd api-client-carros

# 2. Instale as dependências
npm install

# 3. Configure a variável de ambiente
cp .env.example .env.local
# edite .env.local e informe a URL do recurso do mockapi.io

# 4. Rode em modo de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Variável de ambiente

| Variável                | Descrição                                                    |
| ----------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL`   | URL completa do recurso `carros` no mockapi.io, **incluindo** o nome do recurso. |

Exemplo:

```env
NEXT_PUBLIC_API_URL="https://67a1b2c3d4e5f6.mockapi.io/api/v1/carros"
```

## Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Em **Environment Variables**, adicione `NEXT_PUBLIC_API_URL` com a URL do mockapi.io.
3. Clique em **Deploy**. A URL de produção será algo como `https://api-client-carros.vercel.app`.

Alternativamente, via CLI:

```bash
npm i -g vercel
vercel login
vercel link
vercel env add NEXT_PUBLIC_API_URL production
vercel --prod
```

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz + Toaster
│   └── page.tsx            # Página inicial
├── components/
│   ├── carros/
│   │   ├── carros-view.tsx      # Estado e orquestração do CRUD
│   │   ├── carros-table.tsx     # Tabela de listagem
│   │   ├── carro-form-dialog.tsx # Modal de criação/edição
│   │   └── carro-delete-dialog.tsx # Confirmação de exclusão
│   └── ui/                 # Componentes shadcn/ui
└── lib/
    └── api/
        └── carros.ts       # Cliente da API (GET, POST, PUT, DELETE)
```

## Scripts

```bash
npm run dev     # ambiente de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # lint
```
