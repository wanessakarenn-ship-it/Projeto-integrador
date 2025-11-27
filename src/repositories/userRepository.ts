import { pool } from '../config/db';
import { Colaborador, Usuario, LoginData } from '../models/User';

/**
 * Repositório responsável pela interação direta com o banco de dados
 * para as tabelas USUARIO e COLABORADOR.
 */
class ColaboradorRepository {
  /**
   * Encontra um usuário (para autenticação) pelo email.
   */
  async findUsuarioByEmail(email: string): Promise<Usuario | null> {
    const query = 'SELECT * FROM public.usuario WHERE email = $1';
    const result = await pool.query(query, [email]);

    return result.rows[0] || null;
  }

  /**
   * Encontra dados do colaborador pelo ID do usuário.
   */
  async findColaboradorByUsuarioId(usuarioId: number): Promise<Colaborador | null> {
    const query = `
        SELECT c.*, pa.nome as perfil_nome
        FROM public.colaborador c
        JOIN public.usuario u ON c.usuario_id = u.id
        JOIN public.perfil_acesso pa ON u.perfil_acesso_id = pa.id
        WHERE c.usuario_id = $1
      `;
    const result = await pool.query(query, [usuarioId]);

    if (!result.rows[0]) return null;

    // Adaptação simples para o tipo Colaborador
    const row = result.rows[0];
    const colaborador: Colaborador = {
      id: row.id,
      usuario_id: row.usuario_id,
      nome: row.nome,
      cargo_id: row.cargo_id,
      gestor_id: row.gestor_id,
      matricula: row.matricula,
      ativo: row.ativo,
      created_at: row.created_at,
      updated_at: row.updated_at,
      perfil: { id: row.perfil_acesso_id, nome: row.perfil_nome, created_at: new Date(), updated_at: new Date() } as any, // Simplificado
    };

    return colaborador;
  }

  // RF 1.2: Implementação para CRUD (Omitted for brevity, but necessary)
  async create(data: Partial<Colaborador>): Promise<Colaborador> {
    // Implementação de inserção
    throw new Error('Method not implemented.');
  }
}

export const colaboradorRepository = new ColaboradorRepository();