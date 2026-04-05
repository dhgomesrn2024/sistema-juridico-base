import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { LancamentoFinanceiro } from '@/modules/financeiro/types'

export async function getLancamentos(): Promise<LancamentoFinanceiro[]> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('lancamentos_financeiros')
    .select('id, tipo, descricao, valor, data_lancamento, status, observacoes, cliente_id, clientes(nome), processos(numero_processo)')
    .order('data_lancamento', { ascending: false })

  if (error) throw new Error(error.message)

  return (data ?? []).map((row) => ({
    id: row.id,
    tipo: row.tipo as LancamentoFinanceiro['tipo'],
    descricao: row.descricao ?? '',
    valor: Number(row.valor) ?? 0,
    dataLancamento: row.data_lancamento ?? '',
    status: (row.status as LancamentoFinanceiro['status']) ?? 'pendente',
    clienteNome: (row.clientes as unknown as { nome: string } | null)?.nome ?? '',
    processoNumero: (row.processos as unknown as { numero_processo: string } | null)?.numero_processo ?? '',
    observacoes: row.observacoes ?? '',
  }))
}
