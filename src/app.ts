import express, { json } from 'express';
import userRoutes from './routes/userRoutes';

// Inicializa a aplicação Express
const app = express();

// Middleware para processar JSON
app.use(json());

// Rota de saúde da aplicação
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Performance Management Backend' });
});

// Uso das Rotas de Usuário/Autenticação
app.use('/api', userRoutes);

export default app;