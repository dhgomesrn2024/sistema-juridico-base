import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { Processo } from '@/modules/processos/types'

export async function getProcessos(): Promise<Processo[]> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('processos')
    .select('id, numero_processo, titulo, area, status, data_abertura, observacoes, cliente_id, clientes(nome)')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)

  return (data ?? []).map((row) => ({
    id: row.id,
    numeroProcesso: row.numero_processo ?? '',
    clienteId: row.cliente_id ?? '',
    clienteNome: (row.clientes as unknown as { nome: string } | null)?.nome ?? '',
    titulo: row.titulo ?? '',
    area: row.area ?? '',
    status: (row.status as Processo['status']) ?? 'ativo',
    dataAbertura: row.data_abertura ?? '',
    observacoes: row.observacoes ?? '',
  }))
}
