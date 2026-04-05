'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FinanceiroTable } from '@/modules/financeiro/components/financeiro-table'
import { LancamentoFormPanel } from '@/modules/financeiro/components/lancamento-form-panel'
import { createLancamento } from '@/modules/financeiro/actions/financeiro-actions'
import type { LancamentoFinanceiro, LancamentoFormValues, LancamentoTipo } from '@/modules/financeiro/types'

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

interface FinanceiroWorkspaceProps {
  initialLancamentos: LancamentoFinanceiro[]
}

export function FinanceiroWorkspace({ initialLancamentos }: FinanceiroWorkspaceProps) {
  const router = useRouter()
  const [lancamentos, setLancamentos] = useState<LancamentoFinanceiro[]>(initialLancamentos)
  const [tipoFilter, setTipoFilter] = useState<'all' | LancamentoTipo>('all')
  const [panelOpen, setPanelOpen] = useState(false)

  const filteredLancamentos = useMemo(() => {
    return lancamentos.filter((lancamento) => (tipoFilter === 'all' ? true : lancamento.tipo === tipoFilter))
  }, [lancamentos, tipoFilter])

  const totalEntradas = lancamentos
    .filter((lancamento) => lancamento.tipo === 'entrada')
    .reduce((sum, lancamento) => sum + lancamento.valor, 0)

  const totalSaidas = lancamentos
    .filter((lancamento) => lancamento.tipo === 'saida')
    .reduce((sum, lancamento) => sum + lancamento.valor, 0)

  const totalPendente = lancamentos
    .filter((lancamento) => lancamento.status === 'pendente')
    .reduce((sum, lancamento) => sum + lancamento.valor, 0)

  const handleSave = async (values: LancamentoFormValues) => {
    setLancamentos((current) => [
      {
        id: `lancamento-${Date.now()}`,
        tipo: values.tipo,
        descricao: values.descricao,
        valor: Number(values.valor),
        dataLancamento: values.dataLancamento,
        status: values.status,
        clienteNome: values.clienteNome,
        processoNumero: values.processoNumero,
        observacoes: values.observacoes,
      },
      ...current,
    ])
    setPanelOpen(false)
    await createLancamento(values)
    router.refresh()
  }

  return (
    <>
      <div className="metric-grid" style={{ marginTop: 0 }}>
        <div className="metric-card">
          <p className="metric-label">Entradas</p>
          <p className="metric-value">{formatCurrency(totalEntradas)}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Saídas</p>
          <p className="metric-value">{formatCurrency(totalSaidas)}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Pendências</p>
          <p className="metric-value">{formatCurrency(totalPendente)}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Resultado do filtro</p>
          <p className="metric-value">{filteredLancamentos.length}</p>
        </div>
      </div>

      <div className="page-card">
        <div className="page-header">
          <div>
            <h2>Controle financeiro</h2>
            <p className="muted-text">Agora a tela já permite cadastrar entradas e saídas com um resumo simples.</p>
          </div>

          <button className="primary-button" onClick={() => setPanelOpen(true)}>Novo lançamento</button>
        </div>

        <div className="toolbar-row" style={{ flexWrap: 'wrap' }}>
          <select className="text-input" style={{ maxWidth: 220 }} value={tipoFilter} onChange={(event) => setTipoFilter(event.target.value as 'all' | LancamentoTipo)}>
            <option value="all">Todos os tipos</option>
            <option value="entrada">Entradas</option>
            <option value="saida">Saídas</option>
          </select>
        </div>
      </div>

      <FinanceiroTable lancamentos={filteredLancamentos} />

      <LancamentoFormPanel open={panelOpen} onClose={() => setPanelOpen(false)} onSave={handleSave} />
    </>
  )
}

