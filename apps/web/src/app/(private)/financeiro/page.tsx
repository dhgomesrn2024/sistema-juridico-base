export const dynamic = 'force-dynamic'

import { AppShell } from '@/components/layout/app-shell'
import { FinanceiroWorkspace } from '@/modules/financeiro/components/financeiro-workspace'
import { getLancamentos } from '@/modules/financeiro/data/get-lancamentos'

export default async function FinanceiroPage() {
  const lancamentos = await getLancamentos()

  return (
    <AppShell
      title="Financeiro"
      subtitle="Área inicial para entradas, saídas e visão resumida de recebimentos."
    >
      <FinanceiroWorkspace initialLancamentos={lancamentos} />
    </AppShell>
  )
}
