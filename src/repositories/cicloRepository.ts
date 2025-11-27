import { pool } from '../config/db';
import { 
  CicloDesempenho, 
  Avaliacao, 
  ResultadoAvaliacao, // <--- Adicionado para tipar o resultado das avaliações
  Competencia, 
  Meta,
  MetricaMerito // <--- Adicionado para tipar a função saveMetricaMerito
} from '../models/User'; // Assumindo que todas as interfaces estão em 'User.ts'

/**
 * Repositório responsável por interagir com as tabelas relacionadas
 * ao ciclo de desempenho (CicloDesempenho, Avaliacao, ResultadoAvaliacao, etc.).
 */
class CicloRepository {

  /**
   * Busca um ciclo de desempenho ativo ou específico.
   * @param cicloId ID do ciclo, se omitido, busca o ciclo mais recente.
   */
  async findCicloById(cicloId?: number): Promise<CicloDesempenho | null> {
    let query = 'SELECT * FROM public.ciclo_desempenho WHERE data_fim >= NOW() ORDER BY data_fim DESC LIMIT 1';
    const params: any[] = [];
    
    if (cicloId) {
      query = 'SELECT * FROM public.ciclo_desempenho WHERE id = $1';
      params.push(cicloId);
    }
    
    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }

  /**
   * RF 2.1 - Busca todos os resultados de avaliação (metas e competências) para um colaborador em um ciclo.
   * Esta query é crítica para o cálculo de mérito e requer um JOIN complexo.
   * * @param avaliadoId ID do colaborador (avaliado)
   * @param cicloId ID do ciclo
   */
  async findAvaliacaoResultsByColaborador(avaliadoId: number, cicloId: number): Promise<ResultadoAvaliacao[]> {
    const query = `
      SELECT 
        ra.id, ra.avaliacao_id, ra.competencia_id, ra.meta_id, ra.nota, 
        ra.comentario, ra.peso_aplicado, ra.created_at, ra.updated_at,
        a.tipo AS tipo_avaliacao
      FROM public.resultado_avaliacao ra
      JOIN public.avaliacao a ON ra.avaliacao_id = a.id
      WHERE a.avaliado_id = $1 AND a.ciclo_id = $2;
    `;
    const result = await pool.query(query, [avaliadoId, cicloId]);
    return result.rows.map(row => ({
        ...row,
        // Garante que os campos de data estão tipados corretamente
        created_at: new Date(row.created_at),
        updated_at: new Date(row.updated_at)
    })) as ResultadoAvaliacao[];
  }

  /**
   * RF 2.1 - Salva o resultado final do cálculo de mérito (Nine Box).
   * @param meritData Dados da MetricaMerito
   */
  async saveMetricaMerito(meritData: Omit<MetricaMerito, 'id' | 'created_at' | 'updated_at'>): Promise<MetricaMerito> {
    const { colaborador_id, ciclo_id, score_competencias, score_metas, score_final_merito, posicao_ninebox, elegivel_carreira, data_calculo } = meritData;
    
    const query = `
      INSERT INTO public.metrica_merito (
        colaborador_id, ciclo_id, score_competencias, score_metas, 
        score_final_merito, posicao_ninebox, elegivel_carreira, data_calculo
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      ON CONFLICT (colaborador_id, ciclo_id) DO UPDATE 
      SET 
        score_competencias = EXCLUDED.score_competencias,
        score_metas = EXCLUDED.score_metas,
        score_final_merito = EXCLUDED.score_final_merito,
        posicao_ninebox = EXCLUDED.posicao_ninebox,
        elegivel_carreira = EXCLUDED.elegivel_carreira,
        data_calculo = EXCLUDED.data_calculo,
        updated_at = NOW()
      RETURNING *;
    `;

    const result = await pool.query(query, [
      colaborador_id, 
      ciclo_id, 
      score_competencias, 
      score_metas, 
      score_final_merito, 
      posicao_ninebox, 
      elegivel_carreira, 
      data_calculo
    ]);
    
    return result.rows[0] as MetricaMerito; // Corrigido o cast de retorno
  }

  // Métodos auxiliares para buscar configurações (pesos, faixas, etc.)
  async getConfigPesos(): Promise<{ metas: number, competencias: number }> {
      // Simulação de busca de configuração (RF 2.1: Pesos Configuráveis)
      // Em um ambiente real, viria de uma tabela de configuração.
      return { metas: 0.6, competencias: 0.4 }; // 60% Metas, 40% Competências
  }
}

export const cicloRepository = new CicloRepository();