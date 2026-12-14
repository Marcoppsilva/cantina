import { Router } from 'express';

import * as authController from '../controllers/auth.controller.js';
import { loginLimiter } from '../middlewares/login-limiter.middleware.js';

const router = Router();

router.get('/', authController.showLogin);

router.post('/', loginLimiter, authController.login);

router.post('/logout', authController.logout);

export default router;