'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ClienteFormPanel } from '@/modules/clientes/components/cliente-form-panel'
import { ClientesTable } from '@/modules/clientes/components/clientes-table'
import { emptyClienteForm } from '@/modules/clientes/data/mock-clientes'
import { createCliente, updateCliente } from '@/modules/clientes/actions/clientes-actions'
import type { Cliente, ClienteFormValues } from '@/modules/clientes/types'

function matchesSearch(cliente: Cliente, term: string) {
  const normalized = term.trim().toLowerCase()

  if (!normalized) return true

  return [cliente.nome, cliente.cpf, cliente.telefone, cliente.email]
    .filter(Boolean)
    .some((field) => field.toLowerCase().includes(normalized))
}

interface ClientesWorkspaceProps {
  initialClientes: Cliente[]
}

export function ClientesWorkspace({ initialClientes }: ClientesWorkspaceProps) {
  const router = useRouter()
  const [clientes, setClientes] = useState<Cliente[]>(initialClientes)
  const [searchTerm, setSearchTerm] = useState('')
  const [panelMode, setPanelMode] = useState<'create' | 'edit'>('create')
  const [panelOpen, setPanelOpen] = useState(false)
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null)

  const filteredClientes = useMemo(() => clientes.filter((cliente) => matchesSearch(cliente, searchTerm)), [clientes, searchTerm])

  const handleCreate = () => {
    setPanelMode('create')
    setSelectedCliente(null)
    setPanelOpen(true)
  }

  const handleEdit = (cliente: Cliente) => {
    setPanelMode('edit')
    setSelectedCliente(cliente)
    setPanelOpen(true)
  }

  const handleSave = async (values: ClienteFormValues) => {
    if (panelMode === 'edit' && selectedCliente) {
      setClientes((current) => current.map((c) => (c.id === selectedCliente.id ? { ...c, ...values } : c)))
      setPanelOpen(false)
      await updateCliente(selectedCliente.id, values)
      router.refresh()
      return
    }

    const tempId = `cliente-${Date.now()}`
    setClientes((current) => [{ id: tempId, ...emptyClienteForm, ...values }, ...current])
    setPanelOpen(false)
    await createCliente(values)
    router.refresh()
  }

  return (
    <>
      <div className="metric-grid" style={{ marginTop: 0 }}>
        <div className="metric-card">
          <p className="metric-label">Total de clientes</p>
          <p className="metric-value">{clientes.length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Com e-mail</p>
          <p className="metric-value">{clientes.filter((cliente) => Boolean(cliente.email)).length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Com telefone</p>
          <p className="metric-value">{clientes.filter((cliente) => Boolean(cliente.telefone)).length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Resultado da busca</p>
          <p className="metric-value">{filteredClientes.length}</p>
        </div>
      </div>

      <div className="page-card">
        <div className="page-header">
          <div>
            <h2>Carteira de clientes</h2>
            <p className="muted-text">Agora a tela já permite buscar, cadastrar e editar de forma local.</p>
          </div>

          <button className="primary-button" onClick={handleCreate}>Novo cliente</button>
        </div>

        <div className="toolbar-row">
          <div className="search-card" style={{ minWidth: 'unset', width: '100%' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, opacity: 0.45 }}>
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="search-input"
              placeholder="Buscar por nome, CPF, telefone ou e-mail"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Buscar clientes"
            />
          </div>
        </div>
      </div>

      <ClientesTable clientes={filteredClientes} onEdit={handleEdit} />

      <ClienteFormPanel mode={panelMode} cliente={selectedCliente} open={panelOpen} onClose={() => setPanelOpen(false)} onSave={handleSave} />
    </>
  )
}

