/** Conteúdo das quatro páginas de serviço. O desenho está em layouts/Servico.astro. */

export const servicos = {
  'construcao-do-zero': {
    // Sem foto até haver uma obra do zero concluída e fotografada.
    linha: 'Uma casa boa se mede anos depois da entrega.',
    titulo: ['Falha escondida', 'custa caro depois.'],
    texto: [
      'Trinca, infiltração e fissura quase nunca aparecem na vistoria de entrega. Elas nascem antes, num encunhamento mal feito, numa impermeabilização que faltou, numa alvenaria sem amarração com a estrutura.',
      'Quem já diagnosticou esses problemas em imóveis prontos sabe onde eles começam. Levamos essa experiência para a obra nova, residencial ou comercial, e tratamos cada ponto na etapa certa. É rigor de execução, não material mais caro.',
    ],
    lista: {
      titulo: 'Onde olhamos primeiro',
      itens: ['Amarração entre alvenaria e estrutura', 'Impermeabilização', 'Traço e aditivos da argamassa', 'Elétrica dimensionada para o uso real', 'Compatibilização dos projetos antes de começar'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero um orçamento para construir.',
  },

  'reforma-retrofit': {
    foto: { src: '/ensaio/apto-sala.jpg', alt: 'Sala do Apartamento 301 depois da reforma, com painel marmorizado, luz embutida e varanda envidraçada' },
    linha: 'Toda reforma começa por entender o que já existe.',
    titulo: ['Primeiro a visita,', 'depois o orçamento.'],
    texto: [
      'Ninguém sabe exatamente o que há atrás de uma parede até abri-la. Por isso vamos ao imóvel antes de falar em preço: olhamos a estrutura, as instalações e os sinais de problema antigo, e conferimos o que o projeto diz com o que foi construído.',
      'Desse diagnóstico sai uma proposta com escopo, prazo e valor definidos, e com o que não está incluso escrito também. O contrato, a ART e o seguro da obra ficam prontos antes do primeiro dia de trabalho.',
    ],
    frentes: [
      {
        titulo: 'Casas e apartamentos',
        texto: 'Do piso à marcenaria. Em condomínio, cuidamos também da aprovação do síndico, dos horários do prédio e da documentação que a administração pede.',
        foto: { src: '/ensaio/apto-cozinha.jpg', alt: 'Cozinha do Apartamento 301, com ilha clara e metais dourados' },
        obra: 'apartamento-301',
      },
      {
        titulo: 'Lojas e escritórios',
        texto: 'Instalações dimensionadas para o uso real do espaço e etapas planejadas em torno da data em que você precisa abrir.',
        foto: { src: '/ensaio/cafe-mural.jpg', alt: 'Salão da The Best Coffee, com parede ilustrada e mesas de madeira' },
        obra: 'the-best-coffee',
      },
    ],
    mensagem: 'Olá! Vim pelo site da Rimani e quero um orçamento de reforma.',
  },

  'regularizacao-tecnica': {
    foto: { src: '/ensaio/cafe-fachada.jpg', alt: 'Fachada em arcos de um edifício no centro de Curitiba' },
    linha: 'Cada obra irregular começa de um ponto diferente.',
    titulo: ['Primeiro, saber', 'em que pé está.'],
    texto: [
      'Levantamos o que existe de projeto, alvará e nota fiscal e comparamos com o que foi construído. Daí sai um plano de regularização, com etapas e prazo claros.',
      'Quando o responsável técnico anterior deixou a obra, assumimos a responsabilidade, fazemos os memoriais, adequamos o projeto e atualizamos o alvará junto a SMU, Sanepar e Copel. O serviço pode ser contratado sozinho, sem depender de uma obra com a Rimani.',
    ],
    lista: {
      titulo: 'Situações que resolvemos',
      itens: ['Tem alvará, mas não tem projeto aprovado', 'A obra foi executada diferente do projeto', 'Falta nota fiscal ou falta o SMOP', 'O responsável técnico abandonou a obra'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e preciso regularizar uma obra.',
  },

  'gestao-de-obras': {
    foto: { src: '/ensaio/ruffino-reuniao.jpg', alt: 'Sala de reunião da Ruffino, com painel ripado e parede vermelha' },
    linha: 'Você contrata quem executa. Nós coordenamos.',
    titulo: ['Você sabe onde', 'a obra está.'],
    texto: [
      'Toda compra relevante passa por no mínimo três orçamentos antes da sua aprovação. Os lançamentos do mês chegam reunidos num único pagamento, sem boleto avulso.',
      'Uma vez por semana você recebe um relatório com o que foi feito, o que vem a seguir e o avanço previsto ao lado do realizado. A gestão serve tanto para uma obra que já começou quanto para uma obra inteira com a Rimani.',
    ],
    // Dos relatórios semanais reais da obra (01WR a 04WR).
    relatorio: {
      titulo: 'Previsto e realizado',
      nota: 'Avanço das quatro primeiras semanas da obra da Ruffino, como saiu nos relatórios.',
      semanas: [[11, 20], [22, 55], [32, 70], [44, 75]],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero saber sobre gestão de obra.',
  },
};

/*
 * PENDENTE DE VALIDAÇÃO: estes prazos são a média do setor para um
 * apartamento de porte médio, não medições de obra da Rimani. Matheus
 * precisa conferir antes de publicar — prazo errado no site de um
 * engenheiro é o tipo de detalhe que derruba a confiança de outro técnico.
 */
export const cronograma = {
  titulo: 'Como uma reforma de apartamento se distribui no tempo',
  semanas: 12,
  nota:
    'Exemplo de um apartamento de porte médio, com as etapas se sobrepondo como acontece na obra — a instalação começa antes de a demolição acabar. O cronograma da sua obra sai do diagnóstico técnico, com as datas da sua.',
  etapas: [
    { nome: 'Demolição e remoção', de: 0, ate: 1.5 },
    { nome: 'Hidráulica e elétrica', de: 1, ate: 4 },
    { nome: 'Alvenaria e forro', de: 3, ate: 6 },
    { nome: 'Revestimentos e pisos', de: 5, ate: 8.5 },
    { nome: 'Marcenaria e bancadas', de: 7.5, ate: 10 },
    { nome: 'Pintura, louças e metais', de: 9, ate: 11.5 },
    { nome: 'Limpeza fina e entrega', de: 11.5, ate: 12 },
  ],
};
