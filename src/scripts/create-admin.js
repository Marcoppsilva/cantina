import 'dotenv/config';

import bcrypt from 'bcrypt';
import pool from '../config/database.js';

async function createAdmin() {

    const username = process.env.ADMIN_USERNAME;
    const email = process.env.ADMIN_EMAIL;
    const name = process.env.ADMIN_NAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !email || !name || !password) {
        throw new Error(
            'Define ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_NAME e ADMIN_PASSWORD.'
        );
    }

    if (password.length < 12 || password.length > 128) {
        throw new Error('A password deve ter entre 12 e 128 caracteres.');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await pool.execute(
        `INSERT INTO users
            (username, email, name, password_hash, role)
         VALUES (?, ?, ?, ?, 'admin')`,
        [username, email, name, passwordHash]
    );

    console.log('Administrador criado com sucesso.');

}

try {
    await createAdmin();
} catch (error) {
    console.error('Erro:', error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}