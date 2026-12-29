/**
 * Portfólio.
 *
 * `status: 'complete'` — texto validado, publicável.
 * `status: 'draft'`    — dados de obra ainda não levantados (metragem, tipo de
 *                        intervenção, prazo). O layout usa placeholder até lá.
 *
 * `status: 'arquivada'` — fora do site até ter fotos à altura.
 *
 * `stage: 'andamento'` — obra em execução. Aparece no portfólio com selo, para
 *                        não vender como entregue o que ainda está em obra.
 *                        Ausente ou 'entregue' significa concluída.
 *
 * Imagens: a primeira foto de `gallery` é a capa da obra e alimenta o topo da
 * página, o card do portfólio e o destaque da home. Onde ainda não há foto,
 * entra um bloco de cor sólida com legenda, em vez de banco de imagens
 * genérico. Para publicar, aponte { src, alt } para arquivos em /public/obras/.
 */

const todas = [
  {
    /**
     * Destaque principal do site, conforme previsto no briefing: a obra assume
     * o posto assim que as fotos profissionais ficam prontas.
     *
     * ATENÇÃO: o texto abaixo é rascunho, escrito a partir das fotos. O
     * briefing registrava que o texto desta obra ainda não havia sido escrito.
     * Precisa de validação antes de ir ao ar em produção.
     */
    slug: 'the-best-coffee',
    status: 'complete',
    featured: true,
    name: 'The Best Coffee',
    client: 'The Best Coffee',
    positioning:
      'Um ponto comercial entregue pronto para operar, da obra bruta ao balcão servindo o primeiro café.',
    type: 'Franquia comercial',
    // PENDENTE: área e prazo desta obra.
    facts: [
      { label: 'Intervenção', value: 'Reforma comercial completa' },
      { label: 'Segmento', value: 'Franquia de cafeteria' },
      { label: 'Local', value: 'Curitiba' },
      { label: 'Status', value: 'Concluída' },
    ],
    challenge:
      'Obra de franquia tem um prazo que não é só do cliente. É o aluguel que já corre, a data de inauguração anunciada e um padrão de marca que a franqueadora não negocia. O ponto precisava sair de espaço bruto para cafeteria operando, sem que nenhum desses três cedesse.',
    body: [
      'Reforma completa de ponto comercial para a franquia The Best Coffee. As instalações elétricas e hidráulicas foram dimensionadas para o uso real de uma cafeteria, com os pontos de força que máquina de café, balcão refrigerado e cozinha exigem em operação contínua.',
      'O acabamento seguiu o manual da marca: iluminação em trilho, revestimentos, marcenaria sob medida no balcão, nas mesas e nos bancos, e a comunicação visual de parede. O resultado é um ponto pronto para abrir na data combinada.',
    ],
    scope: [
      'Instalações elétricas dimensionadas para operação de cafeteria',
      'Instalações hidráulicas',
      'Forro e iluminação em trilho',
      'Revestimentos e pisos',
      'Marcenaria sob medida do balcão, mesas e bancos',
      'Comunicação visual e fachada no padrão da franquia',
    ],
    gallery: [
      { src: '/ensaio/cafe-frente.jpg', alt: 'Salão da cafeteria com painel verde, letreiro luminoso e mesas de madeira' },
      { src: '/ensaio/cafe-salao.jpg', alt: 'Vista do salão a partir da entrada, com balcão e marcenaria sob medida' },
      { src: '/ensaio/cafe-mural.jpg', alt: 'Parede com ilustração de ramos de café e iluminação em trilho' },
      { src: '/ensaio/cafe-cozinha.jpg', alt: 'Cozinha com marcenaria, bancada preta e revestimento em azulejo' },
      { src: '/ensaio/cafe-canto.jpg', alt: 'Mesa junto ao painel verde e ao balcão refrigerado' },
      { src: '/ensaio/cafe-fachada.jpg', alt: 'Fachada da cafeteria sob os arcos do edifício' },
    ],
  },

  {
    slug: 'reforma-comercial-ruffino',
    status: 'complete',
    featured: false,
    name: 'Comercial Ruffino',
    client: 'Ruffino',
    positioning:
      'Um galpão dos anos 70, décadas sem uso, virou o centro administrativo da Ruffino em sete semanas.',
    type: 'Reforma e retrofit comercial',
    facts: [
      { label: 'Área', value: '300+ m²' },
      { label: 'Intervenção', value: 'Retrofit comercial completo' },
      { label: 'Prazo', value: '7 semanas' },
      { label: 'Ocupação', value: '20+ colaboradores' },
    ],
    challenge:
      'Um galpão com mais de 30 anos, décadas sem uso, e um prazo que não deixava margem para erro. Nem tudo estava visível antes da obra abrir: o escopo real só se definiu com o diagnóstico em campo, não com um orçamento à distância.',
    body: [
      'Um galpão dos anos 70, décadas sem uso, virou o centro administrativo da Ruffino em sete semanas. Mais de 300 m² completamente refeitos: elétrica nova do zero, com troca de quadro e disjuntores; hidráulica revisada; infraestrutura de TI com cabeamento CAT6; forro modular com lã de rocha para conforto acústico; contrapiso, piso e pintura renovados por completo.',
      'O resultado é um espaço pronto para mais de 20 colaboradores trabalharem todos os dias, num prazo que não deixava margem para erro.',
    ],
    scope: [
      'Elétrica nova do zero, com troca de quadro e disjuntores',
      'Hidráulica revisada',
      'Infraestrutura de TI com cabeamento CAT6',
      'Forro modular com lã de rocha para conforto acústico',
      'Contrapiso, piso e pintura renovados por completo',
    ],
    gallery: [
      { src: '/ensaio/ruffino-salao.jpg', alt: 'Centro administrativo da Ruffino em uso, com piso de madeira e forro modular' },
      { src: '/ensaio/ruffino-recepcao.jpg', alt: 'Escritório com painel ripado e janela para o depósito' },
      { src: '/ensaio/ruffino-copa.jpg', alt: 'Copa e parede vermelha ao lado das janelas' },
      { src: '/ensaio/ruffino-mesa.jpg', alt: 'Sala de reunião com painel ripado e parede vermelha' },
      { src: '/ensaio/ruffino-refeitorio.jpg', alt: 'Refeitório com janelas nos dois lados' },
      { src: '/ensaio/ruffino-vestiario.jpg', alt: 'Vestiário com linha de luz no teto e portas brancas' },
    ],
  },

  {
    slug: 'apartamento-301',
    status: 'complete',
    featured: false,
    name: 'Apartamento 301',
    client: null,
    positioning:
      'Um apartamento entregue no ponto de morar, com marcenaria sob medida e iluminação desenhada ambiente a ambiente.',
    type: 'Reforma residencial',
    // PENDENTE: área e prazo desta obra.
    facts: [
      { label: 'Intervenção', value: 'Reforma residencial completa' },
      { label: 'Local', value: 'Curitiba' },
      { label: 'Status', value: 'Concluída' },
    ],
    challenge:
      'Integrar sala, cozinha e varanda num só ambiente contínuo exige que marcenaria, forro e iluminação sejam pensados juntos desde o começo. Cada sanca, cada ponto de luz e cada encontro de material precisa estar resolvido em projeto, porque em acabamento desse nível o erro aparece.',
    body: [
      'Reforma residencial completa, com integração entre sala, cozinha e varanda. A obra incluiu marcenaria sob medida em todos os ambientes, forro com sanca e iluminação embutida, revestimentos e pintura geral.',
    ],
    scope: [
      'Integração entre sala, cozinha e varanda',
      'Marcenaria sob medida',
      'Forro com sanca e iluminação embutida',
      'Revestimentos e pisos',
      'Pintura geral',
    ],
    gallery: [
      { src: '/ensaio/apto-sala.jpg', alt: 'Sala com painel marmorizado, luz embutida e varanda envidraçada' },
      { src: '/ensaio/apto-cozinha.jpg', alt: 'Cozinha com ilha, marcenaria clara e metais dourados' },
      { src: '/ensaio/apto-jantar.jpg', alt: 'Mesa de jantar com a sala e a cozinha integradas ao fundo' },
      { src: '/ensaio/apto-varanda.jpg', alt: 'Varanda com churrasqueira, bancada e vista da cidade' },
    ],
  },

  {
    slug: 'apartamento-centro',
    status: 'complete',
    featured: false,
    name: 'Apartamento Centro',
    client: null,
    positioning:
      'Um apartamento no centro de Curitiba entregue pronto para morar, do piso à marcenaria.',
    type: 'Reforma residencial',
    // PENDENTE: área e prazo desta obra.
    facts: [
      { label: 'Intervenção', value: 'Reforma residencial completa' },
      { label: 'Local', value: 'Centro, Curitiba' },
      { label: 'Status', value: 'Concluída' },
    ],
    challenge:
      'Um apartamento compacto, onde cada ambiente precisava ser resolvido por inteiro: piso, iluminação, revestimento e marcenaria entregues em conjunto, sem sobra de acabamento pela metade.',
    body: [
      'Reforma residencial completa em apartamento no centro de Curitiba. Sala, dormitório e banheiro refeitos, com piso novo em toda a área, iluminação embutida, revestimento de parede no banheiro e marcenaria sob medida.',
    ],
    scope: [
      'Piso novo em toda a área',
      'Iluminação embutida e sanca',
      'Revestimento de parede no banheiro',
      'Marcenaria sob medida',
      'Pintura geral',
    ],
    gallery: [
      { src: '/ensaio/centro-sala.jpg', alt: 'Sala com piso de madeira, sofá azul e janela com vista da cidade' },
      { src: '/ensaio/centro-aparador.jpg', alt: 'Sala com sofá azul e aparador de madeira' },
      { src: '/ensaio/centro-estar.jpg', alt: 'Sala vista em direção à entrada do apartamento' },
      { src: '/ensaio/centro-quarto.jpg', alt: 'Dormitório com porta de correr e iluminação embutida' },
      { src: '/ensaio/centro-quarto-janela.jpg', alt: 'Dormitório com piso de madeira e janela ampla' },
      { src: '/ensaio/centro-banheiro.jpg', alt: 'Banheiro com parede texturizada e nichos de madeira' },
    ],
  },

  {
    slug: 'apartamento-bigorrilho',
    status: 'arquivada',
    featured: false,
    name: 'Apartamento Bigorrilho',
    client: null,
    positioning:
      'Reforma residencial completa em 60 m², com as instalações elétricas e hidráulicas refeitas, em um mês.',
    type: 'Reforma residencial',
    facts: [
      { label: 'Área', value: '60 m²' },
      { label: 'Intervenção', value: 'Reforma residencial completa' },
      { label: 'Prazo', value: '1 mês' },
      { label: 'Local', value: 'Bigorrilho, Curitiba' },
    ],
    challenge:
      'Um apartamento que pedia mais do que acabamento novo: as instalações elétricas e hidráulicas precisavam ser atualizadas por baixo do que se via, sem estender a obra além do mês combinado.',
    body: [
      'Reforma residencial completa em 60 m², com pintura, acabamentos e atualização das instalações elétricas e hidráulicas. A obra foi entregue em um mês, no prazo combinado.',
    ],
    scope: [
      'Instalações elétricas atualizadas',
      'Instalações hidráulicas atualizadas',
      'Acabamentos',
      'Pintura',
    ],
    gallery: [
      { src: '/obras/apartamento-bigorrilho-01.jpg', alt: 'Ambiente integrado após a reforma, com piso novo' },
    ],
  },

  /*
   * FALTA UMA OBRA EM ANDAMENTO AQUI.
   *
   * A faixa de números diz 2 obras em andamento e o portfólio mostra 1. A
   * diferença é proposital: a segunda existe, só não tem fotografia ainda.
   * Não "corrigir" o número para 1 — o que falta é a obra, não o dado.
   */
  {
    slug: 'apartamento-merces',
    status: 'arquivada',
    stage: 'andamento',
    featured: false,
    name: 'Apartamento Mercês',
    client: null,
    positioning:
      'Um pavimento inteiro sendo refeito em Curitiba, da pintura ao piso, com a obra acompanhada semana a semana.',
    type: 'Reforma residencial',
    // PENDENTE: área e prazo desta obra.
    facts: [
      { label: 'Status', value: 'Em andamento' },
      { label: 'Local', value: 'Curitiba' },
    ],
    challenge:
      'Um pavimento amplo, de pé-direito alto e janelas corridas, refeito por inteiro: alvenaria, pintura e piso executados em sequência, com o cronograma reportado semana a semana enquanto a obra corre.',
    body: [
      'Obra em execução. As paredes já receberam pintura e o piso está sendo assentado por etapas. O registro completo, com área, prazo e escopo final, entra aqui na entrega.',
    ],
    scope: ['Alvenaria e divisórias', 'Pintura', 'Piso'],
    gallery: [
      { src: '/obras/dns-01.jpg', alt: 'Ambiente com pintura concluída e janelas corridas' },
      { src: '/obras/dns-02.jpg', alt: 'Vista do pavimento em obra' },
      { src: '/obras/dns-03.jpg', alt: 'Ambiente com parede em azul profundo' },
      { src: '/obras/dns-04.jpg', alt: 'Circulação entre os ambientes' },
      { src: '/obras/dns-05.jpg', alt: 'Piso de madeira já assentado' },
      { src: '/obras/dns-06.jpg', alt: 'Pessoa em movimento dentro do apartamento em obra' },
    ],
  },
];

/** Arquivadas ficam fora do site inteiro até terem fotos à altura. */
export const projects = todas.filter((p) => p.status !== 'arquivada');
