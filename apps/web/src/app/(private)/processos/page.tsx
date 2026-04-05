export const dynamic = 'force-dynamic'

import { AppShell } from '@/components/layout/app-shell'
import { ProcessosWorkspace } from '@/modules/processos/components/processos-workspace'
import { getProcessos } from '@/modules/processos/data/get-processos'
import { getClientes } from '@/modules/clientes/data/get-clientes'

export default async function ProcessosPage() {
  const [processos, clientes] = await Promise.all([getProcessos(), getClientes()])

  return (
    <AppShell
      title="Processos"
      subtitle="Área inicial para controlar número do processo, cliente e situação atual."
    >
      <ProcessosWorkspace initialProcessos={processos} initialClientes={clientes} />
    </AppShell>
  )
}
