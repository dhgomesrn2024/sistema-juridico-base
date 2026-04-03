import type { Processo } from '@/modules/processos/types'

interface ProcessosTableProps {
  processos: Processo[]
  onEdit: (processo: Processo) => void
}

export function ProcessosTable({ processos, onEdit }: ProcessosTableProps) {
  if (processos.length === 0) {
    return (
      <div className="page-card">
        <h2>Nenhum processo encontrado</h2>
        <p className="muted-text">Cadastre o primeiro processo ou ajuste os filtros.</p>
      </div>
    )
  }

  return (
    <div className="page-card">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Cliente</th>
              <th>Título</th>
              <th>Status</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {processos.map((processo) => (
              <tr key={processo.id}>
                <td>
                  <strong>{processo.numeroProcesso}</strong>
                  <div className="muted-text" style={{ marginTop: 6 }}>{processo.area || 'Área não informada'}</div>
                </td>
                <td>{processo.clienteNome}</td>
                <td>
                  <div>{processo.titulo}</div>
                  <div className="muted-text" style={{ marginTop: 6 }}>
                    {processo.dataAbertura ? `Aberto em ${processo.dataAbertura}` : 'Data não informada'}
                  </div>
                </td>
                <td>
                  <span className={`status-badge status-${processo.status}`}>{processo.status}</span>
                </td>
                <td>
                  <button className="secondary-button" onClick={() => onEdit(processo)}>
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

