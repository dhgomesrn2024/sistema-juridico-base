import type { Processo, ProcessoFormValues } from '@/modules/processos/types'

export const mockProcessos: Processo[] = [
  {
    id: 'processo-1',
    numeroProcesso: '0801234-12.2024.8.20.5001',
    clienteId: 'cliente-1',
    clienteNome: 'João da Silva',
    titulo: 'Ação de obrigação de fazer',
    area: 'Cível',
    status: 'ativo',
    dataAbertura: '2024-11-12',
    observacoes: 'Processo inicial da base para demonstração.',
  },
  {
    id: 'processo-2',
    numeroProcesso: '0808877-44.2024.8.20.5001',
    clienteId: 'cliente-2',
    clienteNome: 'Maria Fernandes',
    titulo: 'Cumprimento de sentença',
    area: 'Cível',
    status: 'suspenso',
    dataAbertura: '2024-09-20',
    observacoes: 'Suspenso aguardando manifestação.',
  },
]

export const emptyProcessoForm: ProcessoFormValues = {
  numeroProcesso: '',
  clienteId: '',
  clienteNome: '',
  titulo: '',
  area: '',
  status: 'ativo',
  dataAbertura: '',
  observacoes: '',
}

