import * as dotenv from 'dotenv';
import app from './app';
import { connectDB } from './config/db';

dotenv.config();

const port = process.env.PORT || 3000;

/**
 * Inicia a aplicação:
 * 1. Conecta ao DB.
 * 2. Inicia o servidor HTTP.
 */
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`🔥 Servidor Performance Management rodando em http://localhost:${port}`);
    console.log(`Ambiente: ${process.env.NODE_ENV}`);
  });
}).catch(err => {
  console.error('Falha crítica ao iniciar o servidor após erro de conexão com DB.', err);
  process.exit(1);
});