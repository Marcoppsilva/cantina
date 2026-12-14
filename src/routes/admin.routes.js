import { Router } from 'express';

import { requireAuth } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/role.middleware.js';

const router = Router();

// Todas as rotas deste router exigem autenticação
router.use(requireAuth);

// Dashboard
router.get('/', (req, res) => {

    res.render('admin/dashboard', {
        title: 'Dashboard',
        user: req.session.user
    });

});

// Exemplo: área exclusiva de administração
router.get('/settings', requireRole('admin'), (req, res) => {

    res.render('admin/settings', {
        title: 'Configurações'
    });

});

export default router;