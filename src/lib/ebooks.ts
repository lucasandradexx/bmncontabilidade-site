// src/lib/ebooks.ts
// Dados da Coleção Gestão Descomplicada, usados nas páginas /ebooks.
// Em `dentro`, `imagem: null` significa que a página interna ainda não foi enviada:
// enquanto estiver vazia, a imagem simplesmente não aparece no site.

import { connection } from "next/server";

export type PaginaInterna = { imagem: string | null; legenda: string };

export type Ebook = {
  slug: string;
  volume: number;
  titulo: string;
  gancho: string;
  descricao: string;
  cor: string;
  corFundo: string;
  capa: string;
  checkout: string;
  paginas: number;
  abasPlanilha: number;
  beneficios: string[];
  dores: string[];
  capitulos: string[];
  planilha: { nome: string; texto: string }[];
  dentro: PaginaInterna[];
  calculadora?: boolean;
};

export const PRECO_VOLUME = 37;
export const PRECO_COLECAO = 97;
export const PRECO_SEPARADO = PRECO_VOLUME * 4;
export const CHECKOUT_COLECAO = "https://pay.hotmart.com/X108209990Q";
export const CAPA_COLECAO = "/ebooks/capa-colecao.jpg";

export const EBOOKS: Ebook[] = [
  {
    slug: "empreendedorismo-na-pratica",
    volume: 1,
    titulo: "Empreendedorismo na Prática",
    gancho: "Pare de adivinhar. Comece a lucrar.",
    descricao:
      "Valide sua ideia antes de investir, calcule o preço que realmente dá lucro e saia com um plano de ação de 30 dias.",
    cor: "#E4572E",
    corFundo: "#FDE9E2",
    capa: "/ebooks/capa-vol1.jpg",
    checkout: "https://pay.hotmart.com/N108215117W",
    paginas: 27,
    abasPlanilha: 5,
    beneficios: [
      "Valide uma ideia antes de gastar dinheiro",
      "Calcule o preço certo e o ponto de equilíbrio",
      "Meça se o seu marketing se paga (CAC e LTV)",
    ],
    dores: [
      "Não sei se o meu preço cobre impostos, taxas e o meu salário.",
      "Tenho uma ideia, mas tenho medo de investir e não dar certo.",
    ],
    capitulos: [
      "O cenário de quem empreende em 2026",
      "Mentalidade e perfil empreendedor",
      "Da ideia ao problema: validação antes do investimento",
      "Modelo de negócio: o Canvas em uma página",
      "Preço que dá lucro",
      "Formalização: MEI, ME ou EPP?",
      "Vendas e marketing para pequenos negócios",
      "Seu plano de ação de 30 dias",
    ],
    planilha: [
      { nome: "Autodiagnóstico", texto: "10 competências com pontuação e gráfico do seu perfil" },
      { nome: "Canvas", texto: "os 9 blocos do modelo de negócio prontos para preencher" },
      { nome: "Precificação", texto: "preço, margem e ponto de equilíbrio de até 15 produtos" },
      { nome: "Marketing", texto: "ticket médio, CAC, LTV e LTV/CAC" },
      { nome: "Plano 30 dias", texto: "tarefas com responsável, prazo e status" },
    ],
    dentro: [
      { imagem: null, legenda: "Capítulo 5: a fórmula do preço com o exemplo da Ana" },
      { imagem: null, legenda: "Margem de contribuição e ponto de equilíbrio" },
    ],
    calculadora: true,
  },
  {
    slug: "fluxo-de-caixa-sem-misterio",
    volume: 2,
    titulo: "Fluxo de Caixa sem Mistério",
    gancho: "Seu negócio dá lucro. Cadê o dinheiro?",
    descricao:
      "Entenda por que lucro não é caixa, organize entradas e saídas e enxergue os próximos 12 meses antes que o aperto chegue.",
    cor: "#12856B",
    corFundo: "#DFF3EC",
    capa: "/ebooks/capa-vol2.jpg",
    checkout: "https://pay.hotmart.com/H108215614X",
    paginas: 25,
    abasPlanilha: 5,
    beneficios: [
      "Descubra para onde o dinheiro está indo",
      "Projete 12 meses em 3 cenários",
      "Saia do aperto mesmo com juros altos",
    ],
    dores: [
      "Vendo bem, mas o dinheiro some antes do fim do mês.",
      "Uso a mesma conta para as despesas de casa e da empresa.",
    ],
    capitulos: [
      "Lucro não é caixa",
      "Separando o bolso da pessoa e o da empresa",
      "Montando o fluxo de caixa realizado",
      "Fluxo projetado: enxergando o futuro",
      "Capital de giro e ciclo financeiro",
      "Indicadores e reserva de caixa",
      "Dívidas e crédito com juros altos",
      "Fluxo de caixa e a Reforma Tributária",
      "A rotina de 15 minutos",
    ],
    planilha: [
      { nome: "Lançamentos", texto: "registro diário com categorias prontas" },
      {
        nome: "Resumo mensal",
        texto: "fluxo realizado separado em operacional, investimentos e financiamentos",
      },
      { nome: "Projeção 12 meses", texto: "três cenários com alerta de saldo mínimo" },
      { nome: "Ciclo financeiro", texto: "calcula o capital de giro que o negócio precisa" },
      { nome: "Reserva e Dívidas", texto: "meta de reserva e ranking das dívidas pelo custo" },
    ],
    dentro: [
      { imagem: null, legenda: "Capítulo 1: o caso da lanchonete que teve lucro e ficou sem caixa" },
      { imagem: null, legenda: "Fluxo projetado em três cenários" },
    ],
  },
  {
    slug: "contabilidade-basica-para-nao-contadores",
    volume: 3,
    titulo: "Contabilidade Básica para Não Contadores",
    gancho: "Entenda o que o seu contador te manda.",
    descricao:
      "Aprenda a ler DRE, balanço e indicadores com exemplos resolvidos e converse de igual para igual com o seu contador.",
    cor: "#2F5FD0",
    corFundo: "#E3EAFA",
    capa: "/ebooks/capa-vol3.jpg",
    checkout: "https://pay.hotmart.com/W108215868V",
    paginas: 24,
    abasPlanilha: 4,
    beneficios: [
      "Leia DRE e balanço sem medo",
      "Use indicadores para ver a saúde da empresa",
      "Entenda regimes tributários e as novidades de 2026",
    ],
    dores: [
      "Recebo o balancete do contador e não entendo nada.",
      "Estudo contabilidade e preciso de exemplos resolvidos.",
    ],
    capitulos: [
      "Para que serve a contabilidade",
      "Patrimônio: ativo, passivo e patrimônio líquido",
      "Débito e crédito sem trauma",
      "Competência x caixa",
      "A DRE passo a passo",
      "O balanço patrimonial",
      "Indicadores: transformando números em decisões",
      "Regimes tributários e as novidades de 2026",
      "A rotina com o seu contador",
    ],
    planilha: [
      {
        nome: "Diário e Razão",
        texto: "lançamentos com verificação automática de débito e crédito",
      },
      { nome: "DRE", texto: "subtotais e margens calculados sozinhos" },
      { nome: "Balanço", texto: "confere se o ativo fecha com passivo e patrimônio líquido" },
      { nome: "Indicadores", texto: "liquidez, endividamento, margens e ROE com sinal de alerta" },
    ],
    dentro: [
      { imagem: null, legenda: "Capítulo 5: a DRE linha por linha, com margens" },
      { imagem: null, legenda: "Débito e crédito explicados com cinco fatos" },
    ],
  },
  {
    slug: "reforma-tributaria-descomplicada",
    volume: 4,
    titulo: "Reforma Tributária Descomplicada",
    gancho: "Janeiro de 2027: PIS e Cofins acabam.",
    descricao:
      "CBS, IBS, Simples Nacional e o novo Imposto de Renda: o que muda de 2026 a 2033 e o que fazer agora.",
    cor: "#8A2E6F",
    corFundo: "#F4E4EF",
    capa: "/ebooks/capa-vol4.jpg",
    checkout: "https://pay.hotmart.com/C108219157X",
    paginas: 24,
    abasPlanilha: 5,
    beneficios: [
      "Linha do tempo completa de 2026 a 2033",
      "Simples Nacional: puro ou híbrido?",
      "Checklist com 10 ações para fazer agora",
    ],
    dores: [
      "Ouço falar de CBS, IBS e split payment e não sei o que muda para mim.",
      "Não sei se fico no Simples puro ou se vale o híbrido.",
    ],
    capitulos: [
      "Por que o Brasil precisava mudar",
      "O novo modelo: CBS, IBS e Imposto Seletivo",
      "A linha do tempo: 2023 a 2033",
      "Como funciona o crédito na prática",
      "Split payment: o imposto que não passa pelo seu caixa",
      "Simples Nacional e MEI na reforma",
      "Tratamentos diferenciados e Imposto Seletivo",
      "A outra reforma: Imposto de Renda em 2026",
      "Impactos por setor e checklist de preparação",
    ],
    planilha: [
      { nome: "Linha do tempo", texto: "os marcos de 2023 a 2033 e o que fazer em cada um" },
      { nome: "Simulador de cadeia", texto: "créditos e recolhimento em cada etapa" },
      {
        nome: "Simples: puro x híbrido",
        texto: "comparativo do crédito que o seu cliente aproveita",
      },
      { nome: "Dividendos", texto: "retenção de 10% acima de R$ 50 mil por mês" },
      { nome: "Checklist", texto: "as 10 ações de preparação com status" },
    ],
    dentro: [
      { imagem: null, legenda: "Capítulo 3: a linha do tempo de 2023 a 2033" },
      { imagem: null, legenda: "Como o crédito funciona em uma cadeia de três empresas" },
    ],
  },
];

export const FATOS = [
  {
    valor: "9,3 milhões",
    texto: "de empresas negativadas, recorde histórico",
    fonte: "Fonte: Serasa Experian, ago/2026",
  },
  {
    valor: "13,75%",
    texto: "ao ano: a Selic segue alta e o crédito, caro",
    fonte: "Fonte: Copom, set/2026",
  },
  {
    valor: "01/01/2027",
    texto: "a CBS entra no lugar do PIS e da Cofins",
    fonte: "Fonte: LC 214/2025",
  },
  {
    valor: "R$ 110 mil",
    texto: "é o novo teto do MEI em 2027",
    fonte: "Fonte: Prospera MEI, out/2026",
  },
];

export const FAQ = [
  {
    pergunta: "Como recebo o material?",
    resposta:
      "Logo após a confirmação do pagamento você recebe por e-mail o acesso à área de membros, com os e-books em PDF e as planilhas em Excel para baixar.",
  },
  {
    pergunta: "Preciso saber Excel?",
    resposta:
      "Não. As planilhas já vêm com as fórmulas prontas e um exemplo preenchido. Você só troca os valores das células amarelas e o resto é calculado sozinho.",
  },
  {
    pergunta: "Consigo ler no celular?",
    resposta:
      "Sim. Os PDFs abrem no celular, tablet ou computador. As planilhas funcionam no Excel do computador, no app do Excel e também no Google Planilhas.",
  },
  {
    pergunta: "O conteúdo está atualizado?",
    resposta:
      "Sim. O conteúdo foi atualizado em outubro de 2026, com a Reforma Tributária (CBS e IBS em 2027), as novas regras do Imposto de Renda e o Prospera MEI.",
  },
  {
    pergunta: "E se eu não gostar?",
    resposta:
      "Você tem 7 dias de garantia incondicional. Se o material não for para você, peça o reembolso pela própria plataforma e recebe 100% do valor de volta.",
  },
  {
    pergunta: "O material substitui o meu contador?",
    resposta:
      "Não. É um material educativo para você entender o seu negócio e tomar decisões melhores. Decisões tributárias e societárias devem ser validadas com um contador.",
  },
];

// A pergunta sobre MEI só aparece na página da coleção, depois de "O conteúdo está atualizado?".
export const FAQ_COLECAO = [
  ...FAQ.slice(0, 4),
  {
    pergunta: "Serve para MEI?",
    resposta:
      "Sim. Os exemplos são de pequenos negócios e há explicações específicas sobre MEI, Simples Nacional e o novo limite de faturamento.",
  },
  ...FAQ.slice(4),
];

export function getEbook(slug: string) {
  return EBOOKS.find((ebook) => ebook.slug === slug);
}

const INICIO_DA_CBS = new Date("2027-01-01T00:00:00-03:00").getTime();

// Dias até a CBS entrar em vigor; muda à meia-noite de Brasília. Zero: é o próprio 1º de janeiro.
// Negativo: a data já passou.
export async function diasParaCbs() {
  await connection(); // calcula a cada visita, senão a página ficaria parada na data do build
  return Math.ceil((INICIO_DA_CBS - Date.now()) / 86_400_000);
}
