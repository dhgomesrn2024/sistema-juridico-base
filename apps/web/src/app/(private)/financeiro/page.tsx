import { AppShell } from '@/components/layout/app-shell'
import { FinanceiroWorkspace } from '@/modules/financeiro/components/financeiro-workspace'

export default function FinanceiroPage() {
  return (
    <AppShell
      title="Financeiro"
      subtitle="Área inicial para entradas, saídas e visão resumida de recebimentos."
    >
      <FinanceiroWorkspace />
    </AppShell>
  )
}

