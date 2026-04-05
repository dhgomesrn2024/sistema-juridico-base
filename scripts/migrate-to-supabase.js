/**
 * Script de migração: SQLite (backend antigo) → Supabase (novo sistema)
 *
 * Executa via: node scripts/migrate-to-supabase.js
 */

const SUPABASE_URL = 'https://mqntjvkxsrxzymilslhk.supabase.co';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1xbnRqdmt4c3J4enltaWxzbGhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTIyNTk2MSwiZXhwIjoyMDkwODAxOTYxfQ.dJoyGStzPOsHwTC1eORQ-f2KdVjvgI4LNPtS0f34o9g';

const headers = {
  'apikey': SERVICE_KEY,
  'Authorization': `Bearer ${SERVICE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation',
};

async function supabaseQuery(table, method, body) {
  const url = `${SUPABASE_URL}/rest/v1/${table}`;
  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`${method} ${table}: ${res.status} ${err}`);
  }
  return res.json();
}

// ------- DADOS EXPORTADOS DO SQLITE -------

const CLIENTES = [
  { nome: "CARLOS ANDRÉ SANTOS", cpf: "067.328.198-23", telefone: "(84) 9989-8212", email: null, endereco: "jisojsdoid", cidade: "Natal", estado: "RN", observacoes: null },
  { nome: "Paulo Gurgel de Olveira", cpf: "078.731.287-32", telefone: "(89) 87979-8233", email: "paulo@email.com", endereco: "Rua da Cigarra, 987", cidade: null, estado: null, observacoes: null },
  { nome: "Richardson Silva Araujo", cpf: "069.900.934-22", telefone: "(84) 99090-9898", email: null, endereco: "2erwer", cidade: "Natal", estado: "RN", observacoes: null },
  { nome: "ANACLETO GASPARINI", cpf: "098.983.123-88", telefone: "(84) 9912-8889", email: "anacleto@gmail.com", endereco: "Rua Praia de Buzios, 99, Ponta Negra", cidade: null, estado: null, observacoes: null },
  { nome: "Cleide Nascimento Santos", cpf: "078.489.878-98", telefone: "(85) 90909-3212", email: null, endereco: "Rua da Lima, 928", cidade: "Natal", estado: "RN", observacoes: null },
  { nome: "Luan Vitorino Andrade", cpf: "089.877.893-82", telefone: "(84) 78782-3123", email: null, endereco: "Rua Pedro Simao, 390", cidade: "Santana do Matos", estado: "RN", observacoes: null },
  { nome: "Sandro Oliveira Santos", cpf: "909.878.784-32", telefone: "(84) 89898-2332", email: null, endereco: "Centro", cidade: "Natal", estado: "RN", observacoes: null },
  { nome: "Amadeu Paulino Santos", cpf: "097.379.277-39", telefone: "(98) 03801-9830", email: null, endereco: "fkpaskdpfoa", cidade: "Natal", estado: "RN", observacoes: null },
  { nome: "CLARA ASSUNCAO NOBREGA", cpf: "090.909.800-98", telefone: "(84) 89879-8799", email: "clara@gmail.com", endereco: "Centro", cidade: "Santana do Matos", estado: "RN", observacoes: null },
  { nome: "Bruno da Silva Souza", cpf: "090.998.098-31", telefone: "(84) 98989-3823", email: null, endereco: "Rua Mirassol, 190", cidade: "Assu", estado: "RN", observacoes: null },
  { nome: "Anderson Coqueirão", cpf: "023.023.323-32", telefone: "(84) 99999-0000", email: "anderson.coqueirao@temporario.hm.adv.br", endereco: "TEMPORÁRIO - ATUALIZAR DADOS", cidade: null, estado: null, observacoes: null },
  { nome: "RAFAEL FERREIRA DO NASCIMENTO", cpf: "705.675.934-36", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "DIEGO RODRIGUES DE MORAIS", cpf: "703.783.134-44", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "JAILSON SOARES DA SILVA", cpf: "708.524.964-19", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "LUAN LUCAS DIAS DE AGUIAR", cpf: "044.296.171-55", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "LEONIO PEGADO DA SILVA", cpf: "703.153.774-61", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "FELIPE GABRIEL BARBOSA DA SILVA", cpf: "134.846.534-42", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "ANA LUISA THE BONIFACIO", cpf: "217.607.304-59", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "DENILSON GOMES DE FREITAS", cpf: "126.562.224-86", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "FERNANDO FLORENCIO BERNARDINO DE OLIVEIRA", cpf: "004.275.844-00", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "RAILSON DA SILVA PINHEIRO", cpf: "700.623.364-01", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "IZABELLA MANOELLA DE MEDEIROS", cpf: "088.680.284-92", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "JOSE ADEMAR TEIXEIRA", cpf: "007.107.356-69", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "ARTHUR DUARTE CORTEZ", cpf: "078.581.154-05", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "DEYVISON WANDERLEY SILVA ROCHA", cpf: "707.530.034-22", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "RIAN WESLLEY CONDADO BATASTA", cpf: "708.269.934-43", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "A. A. D. S. J. L.", cpf: "170.872.384-69", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "ANA TEREZA DOS SANTOS ARAUJO", cpf: "014.382.864-90", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "JOALISON DAVID DANTAS", cpf: "130.167.564-47", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "JADSON PATRIC SILVA DANTAS", cpf: "073.612.054-88", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "WILTON FLORENCIO TIMTIM", cpf: "853.082.184-04", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "SERGIO MARCONE SILVA DO NASCIMENTO", cpf: "089.225.824-13", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "EDMILSON SILVA PEREIRA JUNIOR", cpf: "703.936.104-38", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "THIAGO VASCONCELOS VIEIRA", cpf: "149.418.867-80", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "M. C. V. D. S.", cpf: "128.566.994-05", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "JARIA DE MACEDO VASCONCELOS", cpf: "089.361.994-98", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "CARLOS ANDRE NUNES TAVARES", cpf: "016.879.364-47", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "JOSE LEOCADIO FILHO", cpf: "074.241.404-34", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "LUIZ FERNANDES GONCALVES LEONEZ", cpf: "125.112.654-51", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "MAXSON MATHEUS INACIO DE LIMA", cpf: "118.756.014-65", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "VALKENIA DA SILVA SOARES", cpf: "707.429.134-06", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "PATRICIA TENORIO DA SILVA", cpf: "057.708.974-90", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
  { nome: "RICARDO CESAR SILVA DE LIMA", cpf: "301.213.704-10", telefone: null, email: null, endereco: null, cidade: null, estado: null, observacoes: null },
];

// Mapeamento CPF → processos (do SQLite)
const PROCESSOS_RAW = [
  { numero_cnj: "0909090999090909", cliente_cpf: "909.878.784-32", tipo_acao: "Ação Penal", comarca: "Primeiro Grau", assunto: "Natal - 2ª Vara Criminal", situacao: "Em andamento" },
  { numero_cnj: "0808909-82.0312.0.39.8098", cliente_cpf: "090.998.098-31", tipo_acao: "Ação Penal", comarca: "Primeiro Grau", assunto: null, situacao: "Em andamento" },
  { numero_cnj: "0009099-08.7879.2.87.9879", cliente_cpf: "090.909.800-98", tipo_acao: "Habeas Corpus", comarca: "TJRN", assunto: null, situacao: "Em andamento" },
  { numero_cnj: "0852830-36.2025.8.20.5001", cliente_cpf: "023.023.323-32", tipo_acao: "Criminal", comarca: "Natal", vara: "13ª Vara Criminal da Comarca de Natal", assunto: "Defesa Prévia", situacao: "Em andamento", data_abertura: "2025-10-15", observacoes: "Intimação recebida em 15/10/2025 para apresentar defesa prévia" },
];

// Mapeamento CPF → contratos + pagamentos (simplificado como lancamentos financeiros)
const LANCAMENTOS_RAW = [
  // Contratos reais com valor e pagamentos
  { cliente_cpf: "069.900.934-22", descricao: "Contrato trabalhista - 30% sobre eventual condenação", tipo: "entrada", valor: 12000, data: "2024-09-01", status: "pendente" },
  { cliente_cpf: "098.983.123-88", descricao: "Caso empresarial complexo", tipo: "entrada", valor: 25000, data: "2024-09-15", status: "pendente" },
  { cliente_cpf: "078.489.878-98", descricao: "Divórcio consensual - pagamento único", tipo: "entrada", valor: 8000, data: "2024-08-25", status: "pago" },
  { cliente_cpf: "023.023.323-32", descricao: "Honorários iniciais - entrada", tipo: "entrada", valor: 4000, data: "2025-11-15", status: "pendente" },
  { cliente_cpf: "023.023.323-32", descricao: "Processo Criminal 0852830-36.2025.8.20.5001 - Defesa Criminal (entrada R$ 4.000)", tipo: "entrada", valor: 20000, data: "2025-11-15", status: "pendente" },
  { cliente_cpf: "090.909.800-98", descricao: "Habeas Corpus - honorários", tipo: "entrada", valor: 4000, data: "2025-05-19", status: "pendente" },
  // Pagamentos recebidos
  { cliente_cpf: "078.489.878-98", descricao: "Pagamento integral PIX - divórcio", tipo: "entrada", valor: 8000, data: "2024-08-20", status: "pago" },
  { cliente_cpf: "023.023.323-32", descricao: "Entrada contrato - Processo Criminal (dinheiro)", tipo: "entrada", valor: 4000, data: "2025-10-15", status: "pago" },
  { cliente_cpf: "023.023.323-32", descricao: "Pagamento parcela PIX - Processo Criminal", tipo: "entrada", valor: 1000, data: "2025-10-15", status: "pago" },
  { cliente_cpf: "090.909.800-98", descricao: "Pagamento entrada Habeas Corpus PIX", tipo: "entrada", valor: 2000, data: "2025-05-19", status: "pago" },
  { cliente_cpf: "090.909.800-98", descricao: "Pagamento parcial Habeas Corpus PIX", tipo: "entrada", valor: 500, data: "2025-05-19", status: "pago" },
];

// ------- EXECUÇÃO DA MIGRAÇÃO -------

async function main() {
  console.log('🚀 Iniciando migração para Supabase...\n');

  // 1. Limpar dados existentes (para evitar duplicatas em re-execuções)
  console.log('🗑️  Limpando dados existentes...');
  await fetch(`${SUPABASE_URL}/rest/v1/lancamentos_financeiros?id=neq.null`, { method: 'DELETE', headers });
  await fetch(`${SUPABASE_URL}/rest/v1/processos?id=neq.null`, { method: 'DELETE', headers });
  await fetch(`${SUPABASE_URL}/rest/v1/clientes?id=neq.null`, { method: 'DELETE', headers });
  console.log('   ✓ Dados limpos\n');

  // 2. Inserir clientes
  console.log(`📋 Inserindo ${CLIENTES.length} clientes...`);
  const clientesInseridos = await supabaseQuery('clientes', 'POST', CLIENTES);
  console.log(`   ✓ ${clientesInseridos.length} clientes inseridos\n`);

  // Criar mapa CPF → UUID
  const cpfToId = {};
  for (const c of clientesInseridos) {
    if (c.cpf) cpfToId[c.cpf] = c.id;
  }

  // 3. Inserir processos
  console.log(`⚖️  Inserindo ${PROCESSOS_RAW.length} processos...`);
  const processosParaInserir = PROCESSOS_RAW
    .filter(p => cpfToId[p.cliente_cpf])
    .map(p => ({
      cliente_id: cpfToId[p.cliente_cpf],
      numero_processo: p.numero_cnj,
      titulo: p.tipo_acao + (p.assunto ? ` - ${p.assunto}` : ''),
      area: p.tipo_acao,
      status: 'ativo',
      data_abertura: p.data_abertura || null,
      observacoes: p.observacoes || (p.comarca ? `Comarca: ${p.comarca}${p.vara ? ' | ' + p.vara : ''}` : null),
    }));
  const processosInseridos = await supabaseQuery('processos', 'POST', processosParaInserir);
  console.log(`   ✓ ${processosInseridos.length} processos inseridos\n`);

  // 4. Inserir lançamentos financeiros
  console.log(`💰 Inserindo ${LANCAMENTOS_RAW.length} lançamentos financeiros...`);
  const lancamentosParaInserir = LANCAMENTOS_RAW
    .filter(l => cpfToId[l.cliente_cpf])
    .map(l => ({
      cliente_id: cpfToId[l.cliente_cpf],
      tipo: l.tipo,
      descricao: l.descricao,
      valor: l.valor,
      data_lancamento: l.data,
      status: l.status,
    }));
  const lancamentosInseridos = await supabaseQuery('lancamentos_financeiros', 'POST', lancamentosParaInserir);
  console.log(`   ✓ ${lancamentosInseridos.length} lançamentos inseridos\n`);

  console.log('✅ Migração concluída com sucesso!');
  console.log(`\nResumo:`);
  console.log(`  Clientes: ${clientesInseridos.length}`);
  console.log(`  Processos: ${processosInseridos.length}`);
  console.log(`  Lançamentos financeiros: ${lancamentosInseridos.length}`);
}

main().catch(err => {
  console.error('❌ Erro na migração:', err.message);
  process.exit(1);
});
