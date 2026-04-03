'use client'

import { useEffect, useState } from 'react'
import { emptyLancamentoForm } from '@/modules/financeiro/data/mock-lancamentos'
import type { LancamentoFormValues, LancamentoFinanceiro, LancamentoStatus, LancamentoTipo } from '@/modules/financeiro/types'

interface LancamentoFormPanelProps {
  open: boolean
  onClose: () => void
  onSave: (values: LancamentoFormValues) => void
}

export function LancamentoFormPanel({ open, onClose, onSave }: LancamentoFormPanelProps) {
  const [values, setValues] = useState<LancamentoFormValues>(emptyLancamentoForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setValues(emptyLancamentoForm)
    setError('')
  }, [open])

  if (!open) return null

  const handleChange = (field: keyof LancamentoFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = () => {
    if (!values.descricao.trim()) {
      setError('A descrição é obrigatória.')
      return
    }

    if (!values.valor.trim() || Number(values.valor) <= 0) {
      setError('Informe um valor maior que zero.')
      return
    }

    if (!values.dataLancamento) {
      setError('A data do lançamento é obrigatória.')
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
            <h2 style={{ margin: 0 }}>Novo lançamento</h2>
            <p className="muted-text" style={{ marginTop: 8 }}>
              Cadastre uma entrada ou saída financeira.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <label className="form-field">
            <span>Tipo</span>
            <select value={values.tipo} onChange={(event) => handleChange('tipo', event.target.value as LancamentoTipo)} className="text-input">
              <option value="entrada">Entrada</option>
              <option value="saida">Saída</option>
            </select>
          </label>

          <label className="form-field">
            <span>Status</span>
            <select value={values.status} onChange={(event) => handleChange('status', event.target.value as LancamentoStatus)} className="text-input">
              <option value="pendente">Pendente</option>
              <option value="pago">Pago</option>
            </select>
          </label>

          <label className="form-field form-field-full">
            <span>Descrição</span>
            <input value={values.descricao} onChange={(event) => handleChange('descricao', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Valor</span>
            <input type="number" value={values.valor} onChange={(event) => handleChange('valor', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Data</span>
            <input type="date" value={values.dataLancamento} onChange={(event) => handleChange('dataLancamento', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Cliente</span>
            <input value={values.clienteNome} onChange={(event) => handleChange('clienteNome', event.target.value)} className="text-input" />
          </label>

          <label className="form-field">
            <span>Processo</span>
            <input value={values.processoNumero} onChange={(event) => handleChange('processoNumero', event.target.value)} className="text-input" />
          </label>

          <label className="form-field form-field-full">
            <span>Observações</span>
            <textarea value={values.observacoes} onChange={(event) => handleChange('observacoes', event.target.value)} className="text-area" rows={4} />
          </label>
        </div>

        {error ? <p style={{ color: 'var(--danger)', marginTop: 16 }}>{error}</p> : null}

        <div className="action-row">
          <button className="secondary-button" onClick={onClose}>Cancelar</button>
          <button className="primary-button" onClick={handleSubmit}>Salvar lançamento</button>
        </div>
      </div>
    </div>
  )
}

