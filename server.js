const express = require('express');
const cookieParser = require('cookie-parser');
const crypto = require('crypto');
const app = express();
app.use(express.json());
app.use(cookieParser());

// TODO: Implemente double-submit CSRF protection:
// GET  /csrf-token       → 200 { token: uuid }, seta cookie _csrf com o token
// POST /dados            → verifica header X-CSRF-Token == cookie _csrf
//   - Token ausente/errado → 403
//   - Token correto        → 200 { ok: true }
// Tokens expiram após 1 hora

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
