import * as authService from '../services/auth.service.js';

export function showDashboard(req, res) {

    res.render('admin/dashboard', {
        layout: 'admin/layout',
        user: req.session.user
    });
}

