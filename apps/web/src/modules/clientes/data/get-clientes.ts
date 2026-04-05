import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { Cliente } from '@/modules/clientes/types'

export async function getClientes(): Promise<Cliente[]> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('clientes')
    .select('id, nome, cpf, telefone, email, endereco, cidade, estado, observacoes')
    .order('nome')

  if (error) throw new Error(error.message)

  return (data ?? []).map((row) => ({
    id: row.id,
    nome: row.nome ?? '',
    cpf: row.cpf ?? '',
    telefone: row.telefone ?? '',
    email: row.email ?? '',
    endereco: row.endereco ?? '',
    cidade: row.cidade ?? '',
    estado: row.estado ?? '',
    observacoes: row.observacoes ?? '',
  }))
}
