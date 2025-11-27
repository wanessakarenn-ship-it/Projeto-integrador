import { Router, Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';
import { Colaborador } from '../models/User';
import { colaboradorController } from '../controllers/userController';
import { colaboradorRepository } from '../repositories/userRepository';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

/**
 * Middleware de Autenticação JWT (RNF 3.2 - Segurança)
 * Verifica o token e anexa os dados do colaborador ao objeto de requisição.
 */
const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) {
    return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
  }

  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    
    // Anexa o colaborador ao req para uso posterior nos controllers (RF 4.1)
    const colaborador: Colaborador | null = await colaboradorRepository.findColaboradorByUsuarioId(decoded.userId);

    if (!colaborador) {
        return res.status(403).json({ message: 'Colaborador não encontrado ou inativo.' });
    }

    (req as any).colaborador = colaborador;
    next();
  } catch (error) {
    console.error('Erro de validação de token:', error);
    return res.status(403).json({ message: 'Token inválido ou expirado.' });
  }
};


// Rota de Autenticação
router.post('/auth/login', colaboradorController.login);

// Rotas Protegidas (Exigem autenticação)
router.use(authenticateToken);

// Rota para o perfil (RF 4.1 - Experiência do Colaborador)
router.get('/colaboradores/me', colaboradorController.getProfile);

// Rota para o painel do gestor (RF 3.1)
router.get('/gestao/painel', colaboradorController.getPainelGestor);

export default router;
