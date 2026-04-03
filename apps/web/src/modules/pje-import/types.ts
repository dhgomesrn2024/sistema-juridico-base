export interface PjeProcessoNormalizado {
  tribunal?: string
  numero_processo: string
  classe_judicial?: string
  assunto?: string
  orgao_julgador?: string
  orgao_colegiado?: string
  relator?: string
  valor_da_causa?: string
  valor_numerico?: number
  distribuicao?: string
  distribuicao_iso?: string
  segredo_justica?: string
  polo_ativo?: string
  polo_passivo?: string
  advogados?: string
  movimentacoes?: string
  url?: string
}

export interface PjeImportPreviewItem {
  id: string
  numeroProcesso: string
  clienteSugerido: string
  tituloSugerido: string
  areaSugerida: string
  tribunal: string
  dataAbertura: string
  valorFormatado: string
  segredoJustica: string
}

export interface PjeImportPreview {
  totalProcessos: number
  totalComClienteSugerido: number
  totalComValor: number
  itens: PjeImportPreviewItem[]
}

