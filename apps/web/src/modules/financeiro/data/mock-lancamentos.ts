import type { LancamentoFinanceiro, LancamentoFormValues } from '@/modules/financeiro/types'

export const mockLancamentos: LancamentoFinanceiro[] = [
  {
    id: 'lancamento-1',
    tipo: 'entrada',
    descricao: 'Entrada inicial de honorários',
    valor: 2500,
    dataLancamento: '2025-04-01',
    status: 'pago',
    clienteNome: 'João da Silva',
    processoNumero: '0801234-12.2024.8.20.5001',
    observacoes: 'Pagamento de entrada para demonstração da base.',
  },
  {
    id: 'lancamento-2',
    tipo: 'saida',
    descricao: 'Custas iniciais',
    valor: 320,
    dataLancamento: '2025-04-03',
    status: 'pago',
    clienteNome: 'Maria Fernandes',
    processoNumero: '0808877-44.2024.8.20.5001',
    observacoes: 'Exemplo de saída vinculada a processo.',
  },
  {
    id: 'lancamento-3',
    tipo: 'entrada',
    descricao: 'Parcela pendente de honorários',
    valor: 1800,
    dataLancamento: '2025-04-10',
    status: 'pendente',
    clienteNome: 'João da Silva',
    processoNumero: '',
    observacoes: 'Ainda aguardando pagamento.',
  },
]

export const emptyLancamentoForm: LancamentoFormValues = {
  tipo: 'entrada',
  descricao: '',
  valor: '',
  dataLancamento: '',
  status: 'pendente',
  clienteNome: '',
  processoNumero: '',
  observacoes: '',
}

