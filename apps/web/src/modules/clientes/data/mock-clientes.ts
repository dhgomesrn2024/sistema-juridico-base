import type { Cliente, ClienteFormValues } from '@/modules/clientes/types'

export const mockClientes: Cliente[] = [
  {
    id: 'cliente-1',
    nome: 'João da Silva',
    cpf: '123.456.789-00',
    telefone: '(84) 99999-1000',
    email: 'joao@email.com',
    endereco: 'Rua das Acácias, 120',
    cidade: 'Natal',
    estado: 'RN',
    observacoes: 'Cliente inicial para demonstração da base.',
  },
  {
    id: 'cliente-2',
    nome: 'Maria Fernandes',
    cpf: '987.654.321-00',
    telefone: '(84) 98888-2000',
    email: 'maria@email.com',
    endereco: 'Av. Central, 455',
    cidade: 'Parnamirim',
    estado: 'RN',
    observacoes: 'Exemplo para validar busca e edição.',
  },
]

export const emptyClienteForm: ClienteFormValues = {
  nome: '',
  cpf: '',
  telefone: '',
  email: '',
  endereco: '',
  cidade: '',
  estado: '',
  observacoes: '',
}

