'use server'

import { revalidatePath } from 'next/cache'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { ClienteFormValues } from '@/modules/clientes/types'

export async function createCliente(values: ClienteFormValues) {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('clientes').insert({
    nome: values.nome,
    cpf: values.cpf || null,
    telefone: values.telefone || null,
    email: values.email || null,
    endereco: values.endereco || null,
    cidade: values.cidade || null,
    estado: values.estado || null,
    observacoes: values.observacoes || null,
  })

  if (error) throw new Error(error.message)
  revalidatePath('/clientes')
  revalidatePath('/dashboard')
}

export async function updateCliente(id: string, values: ClienteFormValues) {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('clientes').update({
    nome: values.nome,
    cpf: values.cpf || null,
    telefone: values.telefone || null,
    email: values.email || null,
    endereco: values.endereco || null,
    cidade: values.cidade || null,
    estado: values.estado || null,
    observacoes: values.observacoes || null,
    updated_at: new Date().toISOString(),
  }).eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/clientes')
}
