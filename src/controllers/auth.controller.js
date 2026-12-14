import * as authService from '../services/auth.service.js';

export function showLogin(req, res) {

    if (req.session.user) {
        return res.redirect('/admin/dashboard');
    }

    res.render('auth/login', {
        layout: false,
        error: null
    });
}

export async function login(req, res, next) {
    try {
        const { username, password, remember } = req.body;
        if (
            typeof username !== 'string' ||
            typeof password !== 'string' ||
            !username.trim() ||
            !password ||
            username.length > 150 ||
            password.length > 128
        ) {
            return res.status(400).render('auth/login', {
                layout: false,
                error: 'Credenciais inválidas.'
            });
        }

        const user = await authService.authenticate(
            username.trim(),
            password
        );

        if (!user) {
            return res.status(401).render('auth/login', {
                layout: false,
                error: 'Utilizador ou palavra-passe incorretos.'
            });
        }

        // Renovar o identificador da sessão
        req.session.regenerate((error) => {

            if (error) {
                return next(error);
            }

            req.session.user = user;

            // Sessão normal ou persistente
            if (remember === '1') {
                req.session.cookie.maxAge =
                    30 * 24 * 60 * 60 * 1000;
            } else {
                req.session.cookie.maxAge = null;
            }

            req.session.save((error) => {

                if (error) {
                    return next(error);
                }

                res.redirect('/admin/dashboard');
            });

        });

    } catch (error) {
        next(error);
    }
}

export function logout(req, res, next) {

    req.session.destroy((error) => {

        if (error) {
            return next(error);
        }

        res.clearCookie('app.sid', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/'
        });

        res.redirect('/');
    });
}