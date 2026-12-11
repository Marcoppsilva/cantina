import { Router } from 'express';
import usersRoutes from './users.routes.js';

const router = Router();

router.use('/users', usersRoutes);

router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'API operacional'
    });
});

export default router;