import { AppShell } from '@/components/layout/app-shell'
import { ClientesWorkspace } from '@/modules/clientes/components/clientes-workspace'

export default function ClientesPage() {
  return (
    <AppShell
      title="Clientes"
      subtitle="Área inicial para cadastrar, buscar e editar clientes do escritório."
    >
      <ClientesWorkspace />
    </AppShell>
  )
}
