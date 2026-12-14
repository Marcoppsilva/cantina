import 'dotenv/config';

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import expressLayouts from 'express-ejs-layouts';

import sessionMiddleware from './config/session.js';

import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';

import { csrfProtection } from './middlewares/csrf.middleware.js';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'admin/layout');

// Processamento de dados
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ficheiros públicos
app.use(express.static(path.join(__dirname, 'public')));

// Sessões
app.use(sessionMiddleware);

// Proteção CSRF
app.use(csrfProtection);

// Rotas
app.use('/', authRoutes);
app.use('/admin', adminRoutes);

// Página não encontrada
app.use((req, res) => {
    res.status(404).render('errors/404');
});

// Tratamento de erros
app.use(errorMiddleware);

export default app;