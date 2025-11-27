/**
 * Definições de Tipos TypeScript (Interfaces) para o Módulo de Gestão de Desempenho (Ciclo, Avaliação e Mérito).
 */

// Tipos Restritos para Integridade de Dados
export type PosicaoNineBox = 
  | 'UNDER_PERFORMER' 
  | 'DILEMMA' 
  | 'ENIGMA'
  | 'EFFECTIVE'
  | 'CORE_EMPLOYEE'
  | 'GROWTH_EMPLOYEE'
  | 'TRUSTED_PROFESSIONAL'
  | 'HIGH_IMPACT_PERFORMER'
  | 'FUTURE_LEADER'; // RF 2.2 - Nine Box Dinâmico

export type TipoAvaliacao = 'AUTO' | 'GESTOR' | 'PARES';
export type StatusAvaliacao = 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDO';
export type StatusProcessamento = 'PENDENTE' | 'PROCESSADO' | 'ERRO';


// 1. CICLO_DESEMPENHO
export interface CicloDesempenho {
  id: number;
  nome: string;
  data_inicio: Date;
  data_fim: Date;
  descricao?: string;
  criado_por?: number;
  created_at: Date;
  updated_at: Date;
}

// 2. COMPETENCIA (RF 2.1)
export interface Competencia {
  id: number;
  nome: string;
  descricao: string;
  created_at: Date;
  updated_at: Date;
}

// 3. META (RF 2.1)
export interface Meta {
  id: number;
  ciclo_id: number;
  colaborador_id: number;
  titulo: string;
  descricao: string;
  peso: number; // Peso da meta individual
  created_at: Date;
  updated_at: Date;
}

// 4. AVALIACAO (RF 1.1)
export interface Avaliacao {
  id: number;
  ciclo_id: number;
  avaliado_id: number;
  avaliador_id: number;
  tipo: TipoAvaliacao;
  status: StatusAvaliacao;
  comentario?: string;
  created_at: Date;
  updated_at: Date;
}

// 5. RESULTADO_AVALIACAO (Nota de uma Competência ou Meta)
export interface ResultadoAvaliacao {
  id: number;
  avaliacao_id: number;
  competencia_id?: number; // Para avaliação de competência
  meta_id?: number; // Para avaliação de meta
  nota: number; // Score de 1 a 5
  peso_aplicado: number; // Peso do resultado (e.g., peso da meta ou peso da competência)
  comentario?: string;
  created_at: Date;
  updated_at: Date;
  // Propriedade extra trazida do JOIN:
  tipo_avaliacao?: TipoAvaliacao;
}

// 6. METRICA_MERITO (Resultados consolidados - RF 2.2)
export interface MetricaMerito {
  id: number;
  colaborador_id: number;
  ciclo_id: number;
  score_competencias: number;
  score_metas: number;
  score_final_merito: number;
  posicao_ninebox: PosicaoNineBox;
  elegivel_carreira: boolean; // RF 2.3
  data_calculo: Date;
  created_at: Date;
  updated_at: Date;
}