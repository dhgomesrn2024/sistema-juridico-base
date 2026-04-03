'use client'

import { useEffect, useState } from 'react'
import type { Cliente, ClienteFormValues } from '@/modules/clientes/types'
import { emptyClienteForm } from '@/modules/clientes/data/mock-clientes'

interface ClienteFormPanelProps {
  mode: 'create' | 'edit'
  cliente?: Cliente | null
  open: boolean
  onClose: () => void
  onSave: (values: ClienteFormValues) => void
}

export function ClienteFormPanel({ mode, cliente, open, onClose, onSave }: ClienteFormPanelProps) {
  const [values, setValues] = useState<ClienteFormValues>(emptyClienteForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return

    if (mode === 'edit' && cliente) {
      setValues({
        nome: cliente.nome,
        cpf: cliente.cpf,
        telefone: cliente.telefone,
        email: cliente.email,
        endereco: cliente.endereco,
        cidade: cliente.cidade,
        estado: cliente.estado,
        observacoes: cliente.observacoes,
      })
      setError('')
      return
    }

    setValues(emptyClienteForm)
    setError('')
  }, [open, mode, cliente])

  if (!open) return null

  const handleChange = (field: keyof ClienteFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = () => {
    if (!values.nome.trim()) {
      setError('O nome do cliente é obrigatório.')
      return
    }

    setError('')
    onSave(values)
  }

  return (
    <div className="panel-backdrop">
      <div className="panel-card">
        <div className="page-header" style={{ marginBottom: 18 }}>
          <div>
            <h2 style={{ margin: 0 }}>{mode === 'edit' ? 'Editar cliente' : 'Novo cliente'}</h2>
            <p className="muted-text" style={{ marginTop: 8 }}>
              Preencha os dados principais do cliente.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <label className="form-field">
            <span>Nome</span>
            <input value={values.nome} onChange={(event) => handleChange('nome', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>CPF</span>
            <input value={values.cpf} onChange={(event) => handleChange('cpf', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Telefone</span>
            <input value={values.telefone} onChange={(event) => handleChange('telefone', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>E-mail</span>
            <input value={values.email} onChange={(event) => handleChange('email', event.target.value)} className="text-input" />
          </label>

          <label className="form-field form-field-full">
            <span>Endereço</span>
            <input value={values.endereco} onChange={(event) => handleChange('endereco', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Cidade</span>
            <input value={values.cidade} onChange={(event) => handleChange('cidade', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Estado</span>
            <input value={values.estado} onChange={(event) => handleChange('estado', event.target.value)} className="text-input" />
          </label>

          <label className="form-field form-field-full">
            <span>Observações</span>
            <textarea value={values.observacoes} onChange={(event) => handleChange('observacoes', event.target.value)} className="text-area" rows={4} />
          </label>
        </div>

        {error ? <p style={{ color: 'var(--danger)', marginTop: 16 }}>{error}</p> : null}

        <div className="action-row">
          <button className="secondary-button" onClick={onClose}>Cancelar</button>
          <button className="primary-button" onClick={handleSubmit}>{mode === 'edit' ? 'Salvar alterações' : 'Criar cliente'}</button>
        </div>
      </div>
    </div>
  )
}

