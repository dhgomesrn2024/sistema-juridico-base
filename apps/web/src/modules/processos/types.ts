export type ProcessoStatus = 'ativo' | 'encerrado' | 'suspenso'

export interface Processo {
  id: string
  numeroProcesso: string
  clienteId: string
  clienteNome: string
  titulo: string
  area: string
  status: ProcessoStatus
  dataAbertura: string
  observacoes: string
}

export interface ProcessoFormValues {
  numeroProcesso: string
  clienteId: string
  clienteNome: string
  titulo: string
  area: string
  status: ProcessoStatus
  dataAbertura: string
  observacoes: string
}

