# Login Auth Web (React)

Aplicação frontend construída com React (Vite) para interagir com a API de autenticação (login-auth-api). Permite que usuários façam registro, login e acesso a rotas protegidas usando JWT.

## SOBRE O PROJETO

Esse frontend foi criado para servir como interface de usuário para a API de autenticação. É parte do seu portfólio de full-stack: demonstra como a autenticação funciona na prática, com componentes, contexto de autenticação, rotas privadas, e chamada para backend.

### FUNCIONALIDADES

- Tela de registro (signup)
- Tela de login
- Armazenamento de token JWT no navegador (localStorage ou sessionStorage)
- Proteção de rotas apenas para usuários logados
- Contexto global de autenticação (AuthContext)
- Logout
- Feedback visual (carregamento, erros, sucesso)
- Consumo de API usando fetch ou axios

### TECNOLOGIAS UTILIZADAS

- TypeScript
- React
- Vite
- React Router
- AuthContext / React Context
- Biblioteca para requisições HTTP (axios ou fetch)
- TailwindCSS e componentesdo shadcn-ui

### COMO RODAR O FRONTEND LOCALMENTE

1. Clone o repositório:

```bash
git clone https://github.com/trindadeeesx/login-auth-web.git
cd login-auth-web
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```
npm run dev
```

4. Acesse o navegador:

```
http://localhost:5173
```

---

### CONFIGURAÇÃO PARA INTEGRAR COM A API

Crie um arquivo .env (ou .env.local) baseado no .env.example:

```
VITE_API_URL=http://localhost:8080
```

No código, configure seu cliente HTTP (por exemplo, axios):

```ts
import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
});

export default api;
```

Use esse api para fazer requisições para endpoints de login, registro, etc.

---

### DIAGRAMA DE ARQUITETURA (ASCII)

```
+-----------------------+        HTTP         +----------------------------+
|     Interface React   | <------------------ |        API Backend         |
|  (Registro / Login)   |                     |    (Spring Boot + JWT)     |
+-----------+-----------+                     +-----------+----------------+
            |                                           |
            |                                           |
            v                                           v
+-------------------------+                 +----------------------------+
|   Auth Context / State  |                 |   Controllers / Services   |
|  (Guarda token e user)  |                 |   Validações + Segurança   |
+-------------------------+                 +----------------------------+
            |                                           |
            v                                           v
+-------------------------+                 +----------------------------+
|    Rotas Protegidas     |                 | Persistent User / Role DB  |
| (Ex: /dashboard, /home) |                 |       (Spring Data JPA)    |
+-------------------------+                 +----------------------------+
```

---

### Fluxo:

- Usuário preenche login / registro no React
- React envia request para a API (login-auth-api)
- Se autenticação for bem-sucedida, API retorna JWT
- React salva token no AuthContext + armazenamento local
- Usuário navega por rotas protegidas
- Logout limpa token e redireciona para a página de entrada

---

### MELHORIAS FUTURAS (ROADMAP)

- Implementar refresh token no frontend
- Feedback visual mais elaborado (modais, alerts)
- Validação de formulário mais robusta
- Interface mais bonita com biblioteca UI (Material-UI, Tailwind, etc)
- Testes (unitários e de integração) para componentes e hooks
- Internacionalização (i18n)
- Responsividade (mobile-first design)
- Deploy em Vercel ou Netlify

---

## Autor

Trindade — Desenvolvedor Back-End
GitHub: https://github.com/trindadeeesx
