import { AppShell } from '@/components/layout/app-shell'
import { ProcessosWorkspace } from '@/modules/processos/components/processos-workspace'

export default function ProcessosPage() {
  return (
    <AppShell
      title="Processos"
      subtitle="Área inicial para controlar número do processo, cliente e situação atual."
    >
      <ProcessosWorkspace />
    </AppShell>
  )
}
