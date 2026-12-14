import bcrypt from 'bcrypt';

import * as usersModel from '../models/users.model.js';

export async function authenticate(login, password) {

    const user = await usersModel.findByLogin(login);

    if (!user || !user.is_active) {
        return null;
    }

    const validPassword = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!validPassword) {
        return null;
    }

    // Nunca devolver o hash da password
    const { password_hash, ...safeUser } = user;

    return safeUser;
}