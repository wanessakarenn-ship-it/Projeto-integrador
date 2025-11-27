import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { Colaborador, AuthResponse, LoginData, Usuario } from '../models/User';
import { colaboradorRepository } from '../repositories/userRepository';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

/**
 * Service Layer: Lógica de Negócio para Colaborador e Autenticação.
 * Aqui residirá a lógica de Hash, Geração de Token e o futuro Cálculo de Mérito (RF 2.1).
 */
class ColaboradorService {
  /**
   * Lógica de Autenticação (Login).
   */
  async login({ email, senha }: LoginData): Promise<AuthResponse> {
    // 1. Encontra o usuário
    const usuario: Usuario | null = await colaboradorRepository.findUsuarioByEmail(email);

    if (!usuario) {
      throw new Error('Credenciais inválidas: Email não encontrado.');
    }

    // 2. Compara a senha (RNF 3.2 - Segurança)
    const isPasswordValid = await bcrypt.compare(senha, usuario.senha_hash);

    if (!isPasswordValid) {
      throw new Error('Credenciais inválidas: Senha incorreta.');
    }

    // 3. Obtém dados detalhados do Colaborador (RH)
    const colaborador = await colaboradorRepository.findColaboradorByUsuarioId(usuario.id);

    if (!colaborador) {
      throw new Error('Dados do colaborador ausentes.');
    }

    // 4. Gera o Token JWT
    const token = jwt.sign(
      { userId: usuario.id, perfilId: usuario.perfil_acesso_id, matricula: colaborador.matricula },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    return { token, colaborador };
  }

  // Futura implementação do serviço de cálculo de mérito (RF 2.1)
  async calcularMerito(colaboradorId: number, cicloId: number): Promise<any> {
    // Lógica para obter Avaliacao e ResultadoAvaliacao, aplicar pesos (RF 2.1) e 
    // salvar em MetricaMerito (RF 2.2)
    console.log(`Iniciando cálculo de mérito para Colaborador ${colaboradorId} no Ciclo ${cicloId}`);
    // ... complex logic goes here
    throw new Error('Cálculo de Mérito RF 2.1 não implementado.');
  }

  // Futura lógica para cadastro (RF 1.2 - Admin de Sistemas)
  async register(data: Partial<Colaborador>, rawPassword: string): Promise<Colaborador> {
    // Lógica de hash, inserção em Usuario e Colaborador
    throw new Error('Método de cadastro não implementado.');
  }
}

export const colaboradorService = new ColaboradorService();