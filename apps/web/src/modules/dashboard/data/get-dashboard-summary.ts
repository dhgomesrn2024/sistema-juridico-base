import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { DashboardSummary } from '@/modules/dashboard/types'

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const supabase = createServerSupabaseClient()

  const [
    { count: totalClientes },
    { count: totalProcessos },
    { count: processosAtivos },
    { data: financeiro },
  ] = await Promise.all([
    supabase.from('clientes').select('*', { count: 'exact', head: true }),
    supabase.from('processos').select('*', { count: 'exact', head: true }),
    supabase.from('processos').select('*', { count: 'exact', head: true }).eq('status', 'ativo'),
    supabase.from('lancamentos_financeiros').select('valor, status, tipo').eq('tipo', 'entrada'),
  ])

  const pendente = (financeiro ?? [])
    .filter((l) => l.status === 'pendente')
    .reduce((sum, l) => sum + Number(l.valor), 0)

  const pendenteFmt = pendente.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const recentes = await supabase
    .from('clientes')
    .select('nome, created_at')
    .order('created_at', { ascending: false })
    .limit(5)

  const recentActivities = (recentes.data ?? []).map((c, i) => ({
    id: `cliente-recente-${i}`,
    title: `Cliente cadastrado: ${c.nome}`,
    description: 'Novo cliente adicionado à carteira do escritório.',
    dateLabel: new Date(c.created_at).toLocaleDateString('pt-BR'),
  }))

  return {
    metrics: [
      {
        id: 'clientes',
        label: 'Clientes cadastrados',
        value: String(totalClientes ?? 0),
        helperText: 'Total de clientes na carteira do escritório.',
      },
      {
        id: 'processos',
        label: 'Processos cadastrados',
        value: String(totalProcessos ?? 0),
        helperText: 'Total de processos registrados no sistema.',
      },
      {
        id: 'ativos',
        label: 'Processos ativos',
        value: String(processosAtivos ?? 0),
        helperText: 'Processos em andamento no momento.',
      },
      {
        id: 'pendente',
        label: 'Financeiro pendente',
        value: pendenteFmt,
        helperText: 'Total de honorários ainda não recebidos.',
      },
    ],
    officeSummary: {
      title: 'Escritório em operação',
      description: 'Os dados abaixo refletem o estado atual do banco de dados real. Cadastre clientes, processos e lançamentos financeiros para acompanhar o desempenho do escritório.',
    },
    recentActivities: recentActivities.length > 0 ? recentActivities : [
      {
        id: 'sem-atividade',
        title: 'Nenhuma atividade recente ainda',
        description: 'Assim que você começar a usar clientes, processos e financeiro, os resumos mais recentes aparecerão aqui.',
        dateLabel: 'Agora',
      },
    ],
  }
}
