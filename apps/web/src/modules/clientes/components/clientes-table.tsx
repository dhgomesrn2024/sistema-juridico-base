import type { Cliente } from '@/modules/clientes/types'

interface ClientesTableProps {
  clientes: Cliente[]
  onEdit: (cliente: Cliente) => void
}

export function ClientesTable({ clientes, onEdit }: ClientesTableProps) {
  if (clientes.length === 0) {
    return (
      <div className="page-card">
        <h2>Nenhum cliente encontrado</h2>
        <p className="muted-text">Tente mudar a busca ou cadastre o primeiro cliente.</p>
      </div>
    )
  }

  return (
    <div className="page-card">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Contato</th>
              <th>Localização</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>
                  <strong>{cliente.nome}</strong>
                  <div className="muted-text" style={{ marginTop: 6 }}>{cliente.cpf || 'CPF não informado'}</div>
                </td>
                <td>
                  <div>{cliente.telefone || 'Sem telefone'}</div>
                  <div className="muted-text" style={{ marginTop: 6 }}>{cliente.email || 'Sem e-mail'}</div>
                </td>
                <td>{cliente.cidade && cliente.estado ? `${cliente.cidade} - ${cliente.estado}` : 'Não informado'}</td>
                <td>
                  <button className="secondary-button" onClick={() => onEdit(cliente)}>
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

