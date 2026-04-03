import type { LancamentoFinanceiro } from '@/modules/financeiro/types'

interface FinanceiroTableProps {
  lancamentos: LancamentoFinanceiro[]
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export function FinanceiroTable({ lancamentos }: FinanceiroTableProps) {
  if (lancamentos.length === 0) {
    return (
      <div className="page-card">
        <h2>Nenhum lançamento encontrado</h2>
        <p className="muted-text">Cadastre uma entrada ou saída para começar.</p>
      </div>
    )
  }

  return (
    <div className="page-card">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Descrição</th>
              <th>Valor</th>
              <th>Status</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {lancamentos.map((lancamento) => (
              <tr key={lancamento.id}>
                <td>
                  <span className={`status-badge ${lancamento.tipo === 'entrada' ? 'status-entrada' : 'status-saida'}`}>
                    {lancamento.tipo}
                  </span>
                </td>
                <td>
                  <strong>{lancamento.descricao}</strong>
                  <div className="muted-text" style={{ marginTop: 6 }}>
                    {lancamento.clienteNome || 'Sem cliente'}
                    {lancamento.processoNumero ? ` • ${lancamento.processoNumero}` : ''}
                  </div>
                </td>
                <td>{formatCurrency(lancamento.valor)}</td>
                <td>
                  <span className={`status-badge status-${lancamento.status}`}>{lancamento.status}</span>
                </td>
                <td>{lancamento.dataLancamento}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

