'use server'

import { revalidatePath } from 'next/cache'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { LancamentoFormValues } from '@/modules/financeiro/types'

export async function createLancamento(values: LancamentoFormValues) {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('lancamentos_financeiros').insert({
    tipo: values.tipo,
    descricao: values.descricao,
    valor: Number(values.valor),
    data_lancamento: values.dataLancamento,
    status: values.status,
    observacoes: values.observacoes || null,
  })

  if (error) throw new Error(error.message)
  revalidatePath('/financeiro')
  revalidatePath('/dashboard')
}
