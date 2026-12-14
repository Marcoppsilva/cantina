import Tokens from 'csrf';

const tokens = new Tokens();

export function csrfProtection(req, res, next) {

    if (!req.session.csrfSecret) {
        req.session.csrfSecret = tokens.secretSync();
    }

    res.locals.csrfToken = tokens.create(
        req.session.csrfSecret
    );

    // Validar todos os pedidos que alteram dados
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {

        const token = req.body?._csrf;

        const valid = typeof token === 'string' &&
            tokens.verify(req.session.csrfSecret, token);

        if (!valid) {
            return res.status(403).send(
                'Pedido inválido. Atualize a página e tente novamente.'
            );
        }
    }

    next();
}