'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Cliente } from '@/modules/clientes/types'
import { emptyProcessoForm } from '@/modules/processos/data/mock-processos'
import { createProcesso, updateProcesso } from '@/modules/processos/actions/processos-actions'
import { ProcessoFormPanel } from '@/modules/processos/components/processo-form-panel'
import { ProcessosTable } from '@/modules/processos/components/processos-table'
import type { Processo, ProcessoFormValues, ProcessoStatus } from '@/modules/processos/types'

function matchesSearch(processo: Processo, term: string) {
  const normalized = term.trim().toLowerCase()

  if (!normalized) return true

  return [processo.numeroProcesso, processo.clienteNome, processo.titulo]
    .filter(Boolean)
    .some((field) => field.toLowerCase().includes(normalized))
}

interface ProcessosWorkspaceProps {
  initialProcessos: Processo[]
  initialClientes: Cliente[]
}

export function ProcessosWorkspace({ initialProcessos, initialClientes }: ProcessosWorkspaceProps) {
  const router = useRouter()
  const [clientes] = useState<Cliente[]>(initialClientes)
  const [processos, setProcessos] = useState<Processo[]>(initialProcessos)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | ProcessoStatus>('all')
  const [panelMode, setPanelMode] = useState<'create' | 'edit'>('create')
  const [panelOpen, setPanelOpen] = useState(false)
  const [selectedProcesso, setSelectedProcesso] = useState<Processo | null>(null)

  const filteredProcessos = useMemo(() => {
    return processos.filter((processo) => {
      const searchMatch = matchesSearch(processo, searchTerm)
      const statusMatch = statusFilter === 'all' ? true : processo.status === statusFilter
      return searchMatch && statusMatch
    })
  }, [processos, searchTerm, statusFilter])

  const handleCreate = () => {
    setPanelMode('create')
    setSelectedProcesso(null)
    setPanelOpen(true)
  }

  const handleEdit = (processo: Processo) => {
    setPanelMode('edit')
    setSelectedProcesso(processo)
    setPanelOpen(true)
  }

  const handleSave = async (values: ProcessoFormValues) => {
    if (panelMode === 'edit' && selectedProcesso) {
      setProcessos((current) => current.map((p) => (p.id === selectedProcesso.id ? { ...p, ...values } : p)))
      setPanelOpen(false)
      await updateProcesso(selectedProcesso.id, values)
      router.refresh()
      return
    }

    setProcessos((current) => [{ id: `processo-${Date.now()}`, ...emptyProcessoForm, ...values }, ...current])
    setPanelOpen(false)
    await createProcesso(values)
    router.refresh()
  }

  return (
    <>
      <div className="metric-grid" style={{ marginTop: 0 }}>
        <div className="metric-card">
          <p className="metric-label">Total de processos</p>
          <p className="metric-value">{processos.length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Ativos</p>
          <p className="metric-value">{processos.filter((processo) => processo.status === 'ativo').length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Suspensos</p>
          <p className="metric-value">{processos.filter((processo) => processo.status === 'suspenso').length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Resultado do filtro</p>
          <p className="metric-value">{filteredProcessos.length}</p>
        </div>
      </div>

      <div className="page-card">
        <div className="page-header">
          <div>
            <h2>Gestão de processos</h2>
            <p className="muted-text">Agora a tela já permite buscar, filtrar, cadastrar e editar processos.</p>
          </div>

          <button className="primary-button" onClick={handleCreate}>Novo processo</button>
        </div>

        <div className="toolbar-row" style={{ flexWrap: 'wrap' }}>
          <div className="search-card" style={{ minWidth: 'unset', flex: 1 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, opacity: 0.45 }}>
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="search-input"
              placeholder="Buscar por número, cliente ou título"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Buscar processos"
            />
          </div>

          <select className="text-input" style={{ maxWidth: 220 }} value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'all' | ProcessoStatus)}>
            <option value="all">Todos os status</option>
            <option value="ativo">Ativo</option>
            <option value="encerrado">Encerrado</option>
            <option value="suspenso">Suspenso</option>
          </select>
        </div>
      </div>

      <ProcessosTable processos={filteredProcessos} onEdit={handleEdit} />

      <ProcessoFormPanel mode={panelMode} processo={selectedProcesso} clientes={clientes} open={panelOpen} onClose={() => setPanelOpen(false)} onSave={handleSave} />
    </>
  )
}

