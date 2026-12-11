import dotenv from 'dotenv';
import app from './app.js';
import pool from './config/database.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await pool.query('SELECT 1');

        console.log('Ligação ao MySQL estabelecida.');

        app.listen(PORT, () => {
            console.log(`Servidor disponível na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar aplicação:', error);
        process.exit(1);
    }
}

startServer();