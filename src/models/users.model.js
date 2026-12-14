import pool from '../config/database.js';

export async function findByLogin(login) {

    const sql = `
        SELECT
            id,
            username,
            email,
            name,
            password_hash,
            role,
            is_active
        FROM users
        WHERE username = ? OR email = ?
        LIMIT 1
    `;

    const [rows] = await pool.execute(
        sql,
        [login, login]
    );

    return rows[0] || null;
}

export async function findById(id) {

    const sql = `
        SELECT
            id,
            username,
            email,
            name,
            role,
            is_active
        FROM users
        WHERE id = ?
        LIMIT 1
    `;

    const [rows] = await pool.execute(sql, [id]);

    return rows[0] || null;
}