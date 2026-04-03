'use client'

import { useEffect, useState } from 'react'
import type { Cliente } from '@/modules/clientes/types'
import { emptyProcessoForm } from '@/modules/processos/data/mock-processos'
import type { Processo, ProcessoFormValues, ProcessoStatus } from '@/modules/processos/types'

interface ProcessoFormPanelProps {
  mode: 'create' | 'edit'
  processo?: Processo | null
  clientes: Cliente[]
  open: boolean
  onClose: () => void
  onSave: (values: ProcessoFormValues) => void
}

export function ProcessoFormPanel({ mode, processo, clientes, open, onClose, onSave }: ProcessoFormPanelProps) {
  const [values, setValues] = useState<ProcessoFormValues>(emptyProcessoForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return

    if (mode === 'edit' && processo) {
      setValues({
        numeroProcesso: processo.numeroProcesso,
        clienteId: processo.clienteId,
        clienteNome: processo.clienteNome,
        titulo: processo.titulo,
        area: processo.area,
        status: processo.status,
        dataAbertura: processo.dataAbertura,
        observacoes: processo.observacoes,
      })
      setError('')
      return
    }

    setValues(emptyProcessoForm)
    setError('')
  }, [open, mode, processo])

  if (!open) return null

  const handleChange = (field: keyof ProcessoFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleClientChange = (clienteId: string) => {
    const cliente = clientes.find((item) => item.id === clienteId)
    setValues((current) => ({
      ...current,
      clienteId,
      clienteNome: cliente?.nome || '',
    }))
  }

  const handleSubmit = () => {
    if (!values.numeroProcesso.trim()) {
      setError('O número do processo é obrigatório.')
      return
    }

    if (!values.clienteId) {
      setError('Selecione um cliente para o processo.')
      return
    }

    if (!values.titulo.trim()) {
      setError('O título do processo é obrigatório.')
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
            <h2 style={{ margin: 0 }}>{mode === 'edit' ? 'Editar processo' : 'Novo processo'}</h2>
            <p className="muted-text" style={{ marginTop: 8 }}>
              Preencha os dados principais do processo e vincule a um cliente.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <label className="form-field">
            <span>Número do processo</span>
            <input value={values.numeroProcesso} onChange={(event) => handleChange('numeroProcesso', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Cliente</span>
            <select value={values.clienteId} onChange={(event) => handleClientChange(event.target.value)} className="text-input">
              <option value="">Selecione</option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>
              ))}
            </select>
          </label>

          <label className="form-field form-field-full">
            <span>Título</span>
            <input value={values.titulo} onChange={(event) => handleChange('titulo', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Área</span>
            <input value={values.area} onChange={(event) => handleChange('area', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Status</span>
            <select value={values.status} onChange={(event) => handleChange('status', event.target.value as ProcessoStatus)} className="text-input">
              <option value="ativo">Ativo</option>
              <option value="encerrado">Encerrado</option>
              <option value="suspenso">Suspenso</option>
            </select>
          </label>

          <label className="form-field">
            <span>Data de abertura</span>
            <input type="date" value={values.dataAbertura} onChange={(event) => handleChange('dataAbertura', event.target.value)} className="text-input" />
          </label>

          <label className="form-field form-field-full">
            <span>Observações</span>
            <textarea value={values.observacoes} onChange={(event) => handleChange('observacoes', event.target.value)} className="text-area" rows={4} />
          </label>
        </div>

        {error ? <p style={{ color: 'var(--danger)', marginTop: 16 }}>{error}</p> : null}

        <div className="action-row">
          <button className="secondary-button" onClick={onClose}>Cancelar</button>
          <button className="primary-button" onClick={handleSubmit}>{mode === 'edit' ? 'Salvar alterações' : 'Criar processo'}</button>
        </div>
      </div>
    </div>
  )
}

