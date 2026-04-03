'use client'

import { useMemo, useState } from 'react'
import { ClienteFormPanel } from '@/modules/clientes/components/cliente-form-panel'
import { ClientesTable } from '@/modules/clientes/components/clientes-table'
import { emptyClienteForm, mockClientes } from '@/modules/clientes/data/mock-clientes'
import type { Cliente, ClienteFormValues } from '@/modules/clientes/types'

function matchesSearch(cliente: Cliente, term: string) {
  const normalized = term.trim().toLowerCase()

  if (!normalized) return true

  return [cliente.nome, cliente.cpf, cliente.telefone, cliente.email]
    .filter(Boolean)
    .some((field) => field.toLowerCase().includes(normalized))
}

export function ClientesWorkspace() {
  const [clientes, setClientes] = useState<Cliente[]>(mockClientes)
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

  const handleSave = (values: ClienteFormValues) => {
    if (panelMode === 'edit' && selectedCliente) {
      setClientes((current) => current.map((cliente) => (cliente.id === selectedCliente.id ? { ...cliente, ...values } : cliente)))
      setPanelOpen(false)
      return
    }

    setClientes((current) => [
      {
        id: `cliente-${Date.now()}`,
        ...emptyClienteForm,
        ...values,
      },
      ...current,
    ])
    setPanelOpen(false)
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
            <span>🔎</span>
            <input
              className="search-input"
              placeholder="Buscar por nome, CPF, telefone ou e-mail"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>
      </div>

      <ClientesTable clientes={filteredClientes} onEdit={handleEdit} />

      <ClienteFormPanel mode={panelMode} cliente={selectedCliente} open={panelOpen} onClose={() => setPanelOpen(false)} onSave={handleSave} />
    </>
  )
}

