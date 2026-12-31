export const site = {
  name: 'Construtora Rimani',
  // Razão social no CNPJ. Trocar quando a alteração contratual sair.
  legalName: 'Avanthe Engenharia Ltda',
  cnpj: '64.676.692/0001-75',
  url: 'https://construtorarimani.com.br',
  description:
    'Construção, reforma e retrofit em Curitiba, com responsabilidade técnica direta, cronograma e relatório toda semana.',
  address: {
    street: 'Av. Visconde de Guarapuava, 4628',
    district: 'Batel',
    city: 'Curitiba',
    state: 'PR',
  },
  responsible: {
    name: 'Matheus Costa',
    title: 'Responsável técnico',
    crea: 'CREA PR-234653/D',
    retrato: { src: '/equipe/matheus-costa.jpg', alt: 'Matheus Costa, engenheiro civil, de capacete branco numa obra' },
  },
  whatsapp: {
    // Número em formato internacional, sem símbolos (usado no link wa.me).
    number: '5541984468168',
    display: '(41) 98446-8168',
  },
  instagram: 'https://www.instagram.com/construtora.rimani',
  email: 'contato@construtorarimani.com.br',
  // Mesma conta e mesma conversão que já rodavam no avanthe.com.br. Conta só
  // o clique no WhatsApp; o envio de formulário não conta (Matheus, 29/12/2026).
  ads: {
    conversionId: 'AW-17962374053',
    conversionLabel: 'm5dZCJaNm-ccEKWnkPVC',
  },
  // Google Analytics 4. Mede comportamento — quantos chegaram no formulário e
  // desistiram, em que campo pararam — que é o que o Ads sozinho não conta.
  // Deixar vazio desliga: nenhum script é emitido.
  ga4: 'G-VM8081K6HB',
};


/**
 * Link do WhatsApp com a mensagem já escrita.
 *
 * O cliente abre o aplicativo com o primeiro parágrafo pronto, então não
 * precisa decidir como começar — que é onde a maioria desiste. O texto também
 * diz de onde ele veio, o que serve de contexto para quem atende.
 */
export function whatsapp(texto) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

/** Alvo da conversão do Ads, ou string vazia enquanto os IDs não forem reais. */
export const alvoDeConversao =
  site.ads.conversionId.includes('XXX') || site.ads.conversionLabel.includes('XXX')
    ? ''
    : `${site.ads.conversionId}/${site.ads.conversionLabel}`;

export const nav = [
  { label: 'Sobre', href: '/sobre' },
  {
    label: 'Serviços',
    href: '/construcao-do-zero',
    children: [
      { label: 'Construção do zero', href: '/construcao-do-zero' },
      { label: 'Reformas e retrofits', href: '/reforma-retrofit' },
      { label: 'Regularização técnica', href: '/regularizacao-tecnica' },
      { label: 'Gestão de obras', href: '/gestao-de-obras' },
    ],
  },
  { label: 'Portfólio', href: '/portfolio' },
  { label: 'Contato', href: '/contato' },
];

export const footerLinks = [
  {
    title: 'Serviços',
    links: [
      { label: 'Construção do zero', href: '/construcao-do-zero' },
      { label: 'Reformas e retrofits', href: '/reforma-retrofit' },
      { label: 'Regularização técnica', href: '/regularizacao-tecnica' },
      { label: 'Gestão de obras', href: '/gestao-de-obras' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre', href: '/sobre' },
      { label: 'Portfólio', href: '/portfolio' },
      { label: 'Trabalhe conosco', href: '/recrutamento' },
      { label: 'Fornecedor parceiro', href: '/fornecedores' },
    ],
  },
];

export const services = [
  {
    slug: 'construcao-do-zero',
    title: 'Construção do zero',
    // Título na aba e no resultado do Google.
    metaTitle: 'Construção de casas e espaços comerciais em Curitiba',
    metaDescription:
      'Construção de casas e espaços comerciais em Curitiba, por empreitada ou administração, com engenheiro responsável, ART e relatório toda semana.',
  },
  {
    slug: 'reforma-retrofit',
    title: 'Reformas e retrofits',
    // Título na aba e no resultado do Google.
    metaTitle: 'Reforma e retrofit em Curitiba',
    metaDescription:
      'Reforma de casas, apartamentos, lojas e escritórios em Curitiba. Visita técnica antes do orçamento, por empreitada ou administração, com ART.',
  },
  {
    slug: 'regularizacao-tecnica',
    title: 'Regularização técnica',
    // Título na aba e no resultado do Google.
    metaTitle: 'Regularização de obra em Curitiba',
    metaDescription:
      'Regularização de obra em Curitiba: troca de responsável técnico, memoriais, adequação de projeto e alvará na prefeitura, Sanepar e Copel.',
  },
  {
    slug: 'gestao-de-obras',
    title: 'Gestão de obras',
    // Título na aba e no resultado do Google.
    metaTitle: 'Gestão de obras em Curitiba',
    metaDescription:
      'Obra por administração em Curitiba: custo real com nota em seu nome, três cotações nas compras maiores e relatório com fotos toda semana.',
  },
];

export const serviceOptions = services.map((s) => s.title);
