export type LancamentoTipo = 'entrada' | 'saida'
export type LancamentoStatus = 'pendente' | 'pago'

export interface LancamentoFinanceiro {
  id: string
  tipo: LancamentoTipo
  descricao: string
  valor: number
  dataLancamento: string
  status: LancamentoStatus
  clienteNome?: string
  processoNumero?: string
  observacoes: string
}

export interface LancamentoFormValues {
  tipo: LancamentoTipo
  descricao: string
  valor: string
  dataLancamento: string
  status: LancamentoStatus
  clienteNome: string
  processoNumero: string
  observacoes: string
}

