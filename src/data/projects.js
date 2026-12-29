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
    positioning: 'Uma loja no centro de Curitiba, do espaço bruto ao balcão pronto para servir.',
    type: 'Franquia comercial',
    ficha: { Obra: 'Reforma comercial completa', Local: 'Centro, Curitiba', Arquitetura: 'Antonia Carla', Fotos: 'Vini Moss' },
    texto:
      'Obra de franquia responde a dois donos: quem abre a loja e quem cuida da marca. Dimensionamos elétrica e hidráulica para uma cafeteria em operação contínua e executamos o acabamento pelo manual da franquia, da iluminação em trilho à marcenaria sob medida.',
    scope: ['Instalações elétricas e hidráulicas', 'Forro e iluminação em trilho', 'Pisos e revestimentos', 'Marcenaria sob medida', 'Fachada e comunicação visual'],
    gallery: [
      { src: '/ensaio/cafe-frente.jpg', alt: 'Salão da cafeteria com painel verde, letreiro luminoso e mesas de madeira' },
      { src: '/ensaio/cafe-mural.jpg', alt: 'Parede com ilustração de ramos de café e iluminação em trilho' },
      { src: '/ensaio/cafe-canto.jpg', alt: 'Mesa junto ao painel verde e ao balcão refrigerado' },
      { src: '/ensaio/cafe-parede.jpg', alt: 'Painel verde com letreiro luminoso e estante de produtos' },
      { src: '/ensaio/cafe-cozinha.jpg', alt: 'Cozinha com marcenaria, bancada preta e revestimento em azulejo' },
      { src: '/ensaio/cafe-fachada.jpg', alt: 'Fachada da cafeteria sob os arcos do edifício' },
      { src: '/ensaio/cafe-salao.jpg', alt: 'Vista do salão a partir da entrada, com balcão e marcenaria sob medida' },
    ],
  },

  {
    slug: 'reforma-comercial-ruffino',
    status: 'complete',
    featured: false,
    name: 'Comercial Ruffino',
    client: 'Ruffino',
    positioning: 'A nova sede administrativa da Ruffino, refeita da instalação elétrica ao forro acústico.',
    type: 'Reforma e retrofit comercial',
    ficha: { Obra: 'Reforma e retrofit comercial', Local: 'Cidade Industrial, Curitiba', Arquitetura: 'Bárbara Avila', Fotos: 'Matheus Kaplun' },
    texto:
      'A sede administrativa fica ao lado do depósito, com janela para ele. Retiramos o forro antigo de madeira, refizemos a elétrica e a rede de dados e recuperamos piso e cobertura. O forro acústico controla o ruído do salão, e o vermelho da marca ficou nas paredes da copa e da sala de reunião.',
    scope: ['Demolições e fechamentos em alvenaria', 'Instalação elétrica nova e rede de dados', 'Revisão hidráulica e reparos na cobertura', 'Forro mineral acústico e drywall', 'Contrapiso, piso e pintura'],
    gallery: [
      { src: '/ensaio/ruffino-salao.jpg', alt: 'Centro administrativo da Ruffino em uso, com piso de madeira e forro modular' },
      { src: '/ensaio/ruffino-recepcao.jpg', alt: 'Escritório com painel ripado e janela para o depósito' },
      { src: '/ensaio/ruffino-mesa.jpg', alt: 'Sala de reunião com painel ripado e parede vermelha' },
      { src: '/ensaio/ruffino-copa.jpg', alt: 'Copa e parede vermelha ao lado das janelas' },
      { src: '/ensaio/ruffino-vestiario.jpg', alt: 'Vestiário com linha de luz no teto e portas brancas' },
      { src: '/ensaio/ruffino-refeitorio.jpg', alt: 'Refeitório com janelas nos dois lados' },
    ],
  },

  {
    slug: 'apartamento-301',
    status: 'complete',
    featured: false,
    name: 'Apartamento 301',
    client: null,
    positioning: 'Sala, cozinha e varanda num só ambiente, com marcenaria sob medida e luz embutida.',
    type: 'Reforma residencial',
    ficha: { Obra: 'Reforma residencial completa', Local: 'Curitiba', Arquitetura: 'Luciana Cabanilhas' },
    texto:
      'Integrar sala, cozinha e varanda pede que marcenaria, forro e iluminação sejam resolvidos juntos, ainda no projeto. Cada sanca, cada ponto de luz e cada encontro de material foi definido antes de começar o acabamento, etapa em que qualquer desvio fica à vista.',
    scope: ['Integração entre sala, cozinha e varanda', 'Marcenaria sob medida', 'Forro com sanca e luz embutida', 'Pisos e revestimentos', 'Pintura geral'],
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
    positioning: 'Um apartamento compacto no centro de Curitiba, resolvido do piso à marcenaria.',
    type: 'Reforma residencial',
    // PENDENTE: arquitetura e fotografia desta obra.
    ficha: { Obra: 'Reforma residencial completa', Local: 'Centro, Curitiba' },
    texto:
      'Em apartamento compacto, cada ambiente precisa ser resolvido por inteiro. Sala, dormitório e banheiro foram refeitos em conjunto, com piso novo em toda a área, iluminação embutida e marcenaria sob medida.',
    scope: ['Piso novo em toda a área', 'Sanca e iluminação embutida', 'Revestimento de parede no banheiro', 'Marcenaria sob medida', 'Pintura geral'],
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
