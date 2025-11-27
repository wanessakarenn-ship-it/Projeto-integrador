/**
 * Definições de Tipos TypeScript (Interfaces)
 * O campo 'Colaborador' é a entidade principal de autenticação.
 */

// 8. AVALIACAO Types
export type TipoAvaliacao = 'AUTO' | 'GESTOR' | 'PARES';
export type StatusAvaliacao = 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDO';

// 10. METRICA_MERITO Nine Box Types
export type PosicaoNineBox = 
  | 'UNDER_PERFORMER' 
  | 'DILEMMA' 
  | 'ENIGMA'
  | 'EFFECTIVE'
  | 'CORE_EMPLOYEE'
  | 'GROWTH_EMPLOYEE'
  | 'TRUSTED_PROFESSIONAL'
  | 'HIGH_IMPACT_PERFORMER'
  | 'FUTURE_LEADER';

// 13. COLABORADOR_IMPORT Types
export type StatusProcessamento = 'PENDENTE' | 'PROCESSADO' | 'ERRO';

// 1. PERFIL_ACESSO
export interface PerfilAcesso {
  id: number;
  nome: string;
  descricao?: string;
  created_at: Date;
  updated_at: Date;
}

// 2. USUARIO (Entidade de Autenticação)
export interface Usuario {
  id: number;
  email: string;
  nome: string;
  perfil_acesso_id: number;
  senha_hash: string; // Senha criptografada (RNF 3.2)
  created_at: Date;
  updated_at: Date;
}

// 4. COLABORADOR (Dados de RH)
export interface Colaborador {
  id: number;
  usuario_id: number;
  nome: string;
  cargo_id: number;
  gestor_id?: number;
  matricula: string;
  ativo: boolean;
  created_at: Date;
  updated_at: Date;
  
  // Relacionamentos para facilitar a tipagem no Service Layer:
  perfil?: PerfilAcesso;
  cargo?: Cargo;
  gestor?: Colaborador;
}

// 3. CARGO
export interface Cargo {
  id: number;
  titulo: string;
  descricao?: string;
  created_at: Date;
  updated_at: Date;
}

// 5. CICLO_DESEMPENHO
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

// 6. COMPETENCIA (Novo)
export interface Competencia {
    id: number;
    titulo: string;
    descricao?: string;
    created_at: Date;
    updated_at: Date;
}

// 7. META (Novo)
export interface Meta {
    id: number;
    titulo: string;
    descricao?: string;
    peso: number; // Peso da meta
    created_at: Date;
    updated_at: Date;
}

// 8. AVALIACAO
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

// 9. RESULTADO_AVALIACAO (Novo - Vínculo entre Avaliacao, Competencia/Meta e Nota)
export interface ResultadoAvaliacao {
    id: number;
    avaliacao_id: number;
    competencia_id?: number; // Mutuamente exclusivo com meta_id
    meta_id?: number; // Mutuamente exclusivo com competencia_id
    nota: number; // Score ou nota dada
    comentario?: string;
    peso_aplicado: number;
    created_at: Date;
    updated_at: Date;
}

// 10. METRICA_MERITO (Consolidação)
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

// Interface para dados de login
export interface LoginData {
  email: string;
  senha: string;
}

// Interface para o retorno de autenticação
export interface AuthResponse {
  token: string;
  colaborador: Colaborador;
}