import { Pool } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Configuração da Pool de Conexões com PostgreSQL (RF 1.1)
 * Adere ao RNF 3.2 (Segurança) utilizando variáveis de ambiente.
 */
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

/**
 * Testa a conexão com o banco de dados.
 */
export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Conexão com PostgreSQL bem-sucedida!');
    client.release();
  } catch (error) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', error);
    process.exit(1); // Encerra a aplicação se a conexão falhar
  }
};