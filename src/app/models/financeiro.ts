export type TipoTransacao = 'entrada' | 'saida';

export interface Categoria {
  id_categoria: number;
  nome: string;
  tipo: TipoTransacao;
  icone: string;
  cor: string;
  id_usuario: number | null;
}

export interface CategoriaPayload {
  nome: string;
  tipo: TipoTransacao;
  icone?: string;
  cor?: string;
}

export interface Transacao {
  id_transacao: number;
  id_categoria: number;
  id_usuario: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  data_transacao: string;
  criado_em?: string;
  categoria?: Categoria;
}
export interface TransacaoPayload {
  id_categoria: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  data_transacao: string;
}

export interface FiltrosTransacoes {
  ano?: number;
  mes?: number;
  tipo?: TipoTransacao;
  id_categoria?: number;
}

export interface TransacoesResposta {
  mensagem: string;
  transacoes: Transacao[];
}

export interface GastoCategoria {
  id_categoria: number;
  nome: string;
  icone: string;
  cor: string;
  percentual: number;
  total: number;
  quantidade: number;
}

export interface DashboardResumoResposta {
  mensagem: string;
  periodo: {
    ano: number;
    mes: number;
  };
  resumo: {
    total_entradas: number;
    total_saidas: number;
    saldo: number;
  };
  gastos_por_categoria: GastoCategoria[];
}
