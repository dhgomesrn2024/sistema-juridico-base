import { AppShell } from '@/components/layout/app-shell'
import { PjeImportWorkspace } from '@/modules/pje-import/components/pje-import-workspace'

export default function ImportacaoPjePage() {
  return (
    <AppShell
      title="Importação PJe"
      subtitle="Área de entrada dos processos vindos do extrator que roda na VPS."
    >
      <PjeImportWorkspace />
    </AppShell>
  )
}

