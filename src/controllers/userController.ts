import { Request, Response } from 'express';
import { Colaborador, LoginData, AuthResponse } from '../models/User';
import { colaboradorService } from '../services/userService';

/**
 * Controller responsável por receber as requisições HTTP e orquestrar
 * as chamadas para o Service Layer.
 */
class ColaboradorController {
  /**
   * Endpoint de Login.
   * Rota: POST /auth/login
   */
  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body as LoginData;

      if (!email || !senha) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
      }

      const authResponse: AuthResponse = await colaboradorService.login({ email, senha });

      // RNF 4.1 (Transparência): Retorna o token e os dados do colaborador
      return res.status(200).json({
        message: 'Login bem-sucedido',
        ...authResponse,
      });
    } catch (error: any) {
      console.error('Erro no login:', error.message);
      // Retorna 401 para credenciais inválidas ou 500 para erro interno.
      if (error.message.includes('Credenciais inválidas')) {
        return res.status(401).json({ message: 'Email ou senha inválidos.' });
      }
      return res.status(500).json({ message: 'Erro interno do servidor ao tentar fazer login.' });
    }
  }

  /**
   * Endpoint para obter dados do perfil do colaborador autenticado.
   * Rota: GET /colaboradores/me
   */
  async getProfile(req: Request, res: Response) {
    try {
      // O ID do usuário/colaborador deve vir do token JWT decodificado
      const colaborador = (req as any).colaborador; 
      
      // O colaborador já foi carregado e anexado ao objeto req pelo middleware de autenticação
      return res.status(200).json({ 
        message: 'Dados do perfil obtidos com sucesso (RF 4.1)',
        colaborador 
      });

    } catch (error: any) {
      return res.status(500).json({ message: 'Erro ao buscar perfil.' });
    }
  }

  // RF 1.1: Endpoint para obter o Painel de Acompanhamento (Gestor)
  async getPainelGestor(req: Request, res: Response) {
    // Deve verificar se o perfil é 'Gestor' antes de retornar os dados (RF 3.1)
    return res.status(501).json({ message: 'RF 3.1 Painel do Gestor não implementado.' });
  }
}

export const colaboradorController = new ColaboradorController();