import type { DashboardSummary } from '@/modules/dashboard/types'

export async function getDashboardSummary(): Promise<DashboardSummary> {
  return {
    metrics: [
      {
        id: 'clientes',
        label: 'Clientes cadastrados',
        value: '0',
        helperText: 'Quando os clientes forem entrando, este número atualizará aqui.',
      },
      {
        id: 'processos',
        label: 'Processos cadastrados',
        value: '0',
        helperText: 'A visão geral do escritório começará por este acompanhamento.',
      },
      {
        id: 'ativos',
        label: 'Processos ativos',
        value: '0',
        helperText: 'Ajuda a entender rapidamente a carga atual de trabalho.',
      },
      {
        id: 'pendente',
        label: 'Financeiro pendente',
        value: 'R$ 0,00',
        helperText: 'Depois, esse valor virá dos lançamentos financeiros reais.',
      },
    ],
    officeSummary: {
      title: 'Base pronta para crescimento profissional',
      description:
        'Este dashboard já nasce organizado para receber dados reais do banco sem virar uma tela bagunçada. A ideia é manter a base simples, modular e fácil de replicar para cada advogado.',
    },
    recentActivities: [
      {
        id: 'atividade-1',
        title: 'Nenhuma atividade recente ainda',
        description: 'Assim que você começar a usar clientes, processos e financeiro, os resumos mais recentes aparecerão aqui.',
        dateLabel: 'Agora',
      },
    ],
  }
}

