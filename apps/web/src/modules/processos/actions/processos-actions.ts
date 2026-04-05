'use server'

import { revalidatePath } from 'next/cache'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { ProcessoFormValues } from '@/modules/processos/types'

export async function createProcesso(values: ProcessoFormValues) {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('processos').insert({
    numero_processo: values.numeroProcesso,
    cliente_id: values.clienteId,
    titulo: values.titulo,
    area: values.area || null,
    status: values.status,
    data_abertura: values.dataAbertura || null,
    observacoes: values.observacoes || null,
  })

  if (error) throw new Error(error.message)
  revalidatePath('/processos')
  revalidatePath('/dashboard')
}

export async function updateProcesso(id: string, values: ProcessoFormValues) {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('processos').update({
    numero_processo: values.numeroProcesso,
    cliente_id: values.clienteId,
    titulo: values.titulo,
    area: values.area || null,
    status: values.status,
    data_abertura: values.dataAbertura || null,
    observacoes: values.observacoes || null,
    updated_at: new Date().toISOString(),
  }).eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/processos')
  revalidatePath('/dashboard')
}
