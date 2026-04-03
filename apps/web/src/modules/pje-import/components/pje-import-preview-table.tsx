import type { PjeImportPreviewItem } from '@/modules/pje-import/types'

interface PjeImportPreviewTableProps {
  itens: PjeImportPreviewItem[]
}

export function PjeImportPreviewTable({ itens }: PjeImportPreviewTableProps) {
  if (itens.length === 0) {
    return null
  }

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <h2 style={{ margin: 0 }}>Prévia da importação</h2>
          <p className="muted-text" style={{ marginTop: 8 }}>
            Esta etapa serve para o advogado conferir os dados antes de gravar no sistema.
          </p>
        </div>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Número do processo</th>
              <th>Cliente sugerido</th>
              <th>Título sugerido</th>
              <th>Área</th>
              <th>Data</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {itens.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.numeroProcesso}</strong>
                  <div className="muted-text" style={{ marginTop: 6 }}>{item.tribunal}</div>
                </td>
                <td>{item.clienteSugerido}</td>
                <td>{item.tituloSugerido}</td>
                <td>{item.areaSugerida}</td>
                <td>{item.dataAbertura}</td>
                <td>{item.valorFormatado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

