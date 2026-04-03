import type {
  PjeImportPreview,
  PjeImportPreviewItem,
  PjeProcessoNormalizado,
} from '@/modules/pje-import/types'

function toCurrency(value?: number) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return 'Não informado'
  }

  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function sugerirCliente(texto?: string) {
  if (!texto) return 'Cliente não identificado'

  const firstChunk = texto.split(' | ')[0]?.trim() || texto.trim()
  const beforeCpf = firstChunk.split(' - CPF:')[0]?.trim() || firstChunk
  const beforeRole = beforeCpf.split(' (')[0]?.trim() || beforeCpf

  return beforeRole || 'Cliente não identificado'
}

function sugerirTitulo(item: PjeProcessoNormalizado) {
  if (item.assunto && item.classe_judicial) {
    return `${item.classe_judicial} — ${item.assunto}`
  }

  if (item.classe_judicial) {
    return item.classe_judicial
  }

  if (item.assunto) {
    return item.assunto
  }

  return 'Processo importado do PJe'
}

function sugerirArea(item: PjeProcessoNormalizado) {
  const base = `${item.classe_judicial || ''} ${item.assunto || ''}`.toLowerCase()

  if (base.includes('criminal') || base.includes('habeas corpus')) {
    return 'Criminal'
  }

  if (base.includes('trabalho')) {
    return 'Trabalhista'
  }

  if (base.includes('família') || base.includes('familia')) {
    return 'Família'
  }

  return 'Cível'
}

function normalizarItem(item: PjeProcessoNormalizado, index: number): PjeImportPreviewItem {
  return {
    id: `${item.numero_processo}-${index}`,
    numeroProcesso: item.numero_processo,
    clienteSugerido: sugerirCliente(item.polo_ativo || item.polo_passivo),
    tituloSugerido: sugerirTitulo(item),
    areaSugerida: sugerirArea(item),
    tribunal: item.tribunal || 'Tribunal não informado',
    dataAbertura: item.distribuicao_iso || item.distribuicao || 'Não informada',
    valorFormatado: toCurrency(item.valor_numerico),
    segredoJustica: item.segredo_justica || 'Não informado',
  }
}

export function parsePjeJsonContent(content: string): PjeImportPreview {
  let parsed: unknown

  try {
    parsed = JSON.parse(content)
  } catch {
    throw new Error('O arquivo não é um JSON válido.')
  }

  if (!Array.isArray(parsed)) {
    throw new Error('O arquivo precisa conter uma lista de processos.')
  }

  const validItems = parsed.filter(
    (item): item is PjeProcessoNormalizado => Boolean(item) && typeof item === 'object' && 'numero_processo' in item
  )

  if (validItems.length === 0) {
    throw new Error('Nenhum processo válido foi encontrado nesse arquivo.')
  }

  const itens = validItems.map(normalizarItem)

  return {
    totalProcessos: itens.length,
    totalComClienteSugerido: itens.filter((item) => item.clienteSugerido !== 'Cliente não identificado').length,
    totalComValor: itens.filter((item) => item.valorFormatado !== 'Não informado').length,
    itens,
  }
}

