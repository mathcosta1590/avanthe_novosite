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
    crea: 'CREA-PR PR-234653/D',
  },
  whatsapp: {
    // Número em formato internacional, sem símbolos (usado no link wa.me).
    number: '5541984468168',
    display: '(41) 98446-8168',
  },
  instagram: 'https://www.instagram.com/construtorarimani',
  tagline: 'Solidez que nasce antes da forma.',
  email: 'contato@construtorarimani.com.br',
  // ID de conversão do Google Ads. Preencher com os valores reais da conta
  // antes de publicar: o evento só dispara no envio do formulário de orçamento.
  ads: {
    conversionId: 'AW-XXXXXXXXX',
    conversionLabel: 'XXXXXXXXXXXXXXXXXX',
  },
  // Google Analytics 4. Mede comportamento — quantos chegaram no formulário e
  // desistiram, em que campo pararam — que é o que o Ads sozinho não conta.
  // Deixar vazio desliga: nenhum script é emitido.
  ga4: 'G-XXXXXXXXXX',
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
    short:
      'Obra nova, residencial ou comercial. Cada etapa é executada pensando em como a construção vai se comportar daqui a dez anos, e não só no dia da entrega.',
    metaDescription:
      'Construção residencial e comercial em Curitiba, pensada a partir de como a obra se comporta ao longo do tempo. Rigor de execução e responsabilidade técnica direta.',
  },
  {
    slug: 'reforma-retrofit',
    title: 'Reformas e retrofits',
    short:
      'Reformar pede mais diagnóstico do que construir. Vistoriamos o imóvel antes do orçamento, e o escopo sai do que existe atrás das paredes.',
    metaDescription:
      'Reforma e retrofit em Curitiba com diagnóstico técnico presencial, escopo definido em contrato, ART e seguro de obra emitidos antes da execução.',
  },
  {
    slug: 'regularizacao-tecnica',
    title: 'Regularização técnica',
    short:
      'Obra parada, sem projeto aprovado ou executada em desacordo. Assumimos a responsabilidade técnica e conduzimos projeto e alvará junto aos órgãos.',
    metaDescription:
      'Regularização de obra em Curitiba: transição de responsabilidade técnica, memoriais, adequação de projeto e alvará junto a SMU, Sanepar e Copel.',
  },
  {
    slug: 'gestao-de-obras',
    title: 'Gestão de obras',
    short:
      'Você contrata quem executa e nós coordenamos: três orçamentos por compra relevante, um pagamento por mês e relatório toda semana.',
    metaDescription:
      'Gestão de obras com três orçamentos por compra, pagamento mensal consolidado e relatório semanal de avanço físico previsto versus realizado.',
  },
];

export const serviceOptions = services.map((s) => s.title);
