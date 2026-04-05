export const dynamic = 'force-dynamic'

import { AppShell } from '@/components/layout/app-shell'
import { ClientesWorkspace } from '@/modules/clientes/components/clientes-workspace'
import { getClientes } from '@/modules/clientes/data/get-clientes'

export default async function ClientesPage() {
  const clientes = await getClientes()

  return (
    <AppShell
      title="Clientes"
      subtitle="Área inicial para cadastrar, buscar e editar clientes do escritório."
    >
      <ClientesWorkspace initialClientes={clientes} />
    </AppShell>
  )
}
