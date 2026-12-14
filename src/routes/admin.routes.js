import { Router } from 'express';
import * as dashboardController from '../controllers/dashboard.controller.js';

import { requireAuth } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/role.middleware.js';

const router = Router();

// Todas as rotas deste router exigem autenticação
router.use(requireAuth);

router.get('/dashboard', dashboardController.showDashboard);

// Exemplo: área exclusiva de administração
router.get('/settings', requireRole('admin'), (req, res) => {

    res.render('admin/settings', {
        title: 'Configurações'
    });

});

export default router;