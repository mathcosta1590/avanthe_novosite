/**
 * Conteúdo das quatro páginas de serviço.
 *
 * As quatro têm a mesma estrutura, de propósito (layouts/Servico.astro): foto em
 * tela cheia, frase com dois parágrafos, foto de apoio com quatro itens e os outros
 * serviços. Toda foto diz de qual obra é. Só o conteúdo muda.
 */

export const servicos = {
  'construcao-do-zero': {
    // Trocar pela foto de uma obra do zero quando houver uma concluída.
    foto: { src: '/ensaio/apto-varanda.jpg', alt: 'Varanda do Apartamento 301, com bancada clara e vista da cidade', obra: 'apartamento-301' },
    apoio: { src: '/ensaio/apto-cozinha.jpg', alt: 'Cozinha do Apartamento 301, com ilha clara e marcenaria sob medida', obra: 'apartamento-301' },
    linha: 'Uma casa boa se mede anos depois da entrega.',
    titulo: ['Falha escondida', 'custa caro depois.'],
    texto: [
      'Trinca, infiltração e fissura quase nunca aparecem na vistoria de entrega. Elas nascem antes, num encunhamento mal feito, numa impermeabilização que faltou, numa alvenaria sem amarração com a estrutura.',
      'Quem já diagnosticou esses problemas em imóveis prontos sabe onde eles começam. Levamos essa experiência para a obra nova, residencial ou comercial, e tratamos cada ponto na etapa certa. É rigor de execução, não material mais caro.',
    ],
    lista: {
      titulo: 'Onde olhamos primeiro',
      itens: ['Amarração entre alvenaria e estrutura', 'Impermeabilização', 'Elétrica dimensionada para o uso real', 'Compatibilização dos projetos antes de começar'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero um orçamento para construir.',
  },

  'reforma-retrofit': {
    foto: { src: '/ensaio/apto-sala.jpg', alt: 'Sala do Apartamento 301 depois da reforma, com painel marmorizado, luz embutida e varanda envidraçada', obra: 'apartamento-301' },
    apoio: { src: '/ensaio/cafe-mural.jpg', alt: 'Salão da The Best Coffee, com painel ilustrado e marcenaria', obra: 'the-best-coffee' },
    linha: 'Toda reforma começa por entender o que já existe.',
    titulo: ['Primeiro a visita,', 'depois o orçamento.'],
    texto: [
      'Ninguém sabe exatamente o que há atrás de uma parede até abri-la. Por isso vamos ao imóvel antes de falar em preço: olhamos a estrutura, as instalações e os sinais de problema antigo, e conferimos o que o projeto diz com o que foi construído.',
      'Desse diagnóstico sai uma proposta com escopo, prazo e valor definidos, e com o que não está incluso escrito também. O contrato, a ART e o seguro da obra ficam prontos antes do primeiro dia de trabalho.',
    ],
    lista: {
      titulo: 'O que reformamos',
      itens: ['Casas e apartamentos, do piso à marcenaria', 'Lojas e escritórios, em torno da data de abertura', 'Instalações elétricas e hidráulicas', 'Condomínios, com a papelada do prédio'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero um orçamento de reforma.',
  },

  'regularizacao-tecnica': {
    foto: { src: '/ensaio/cafe-fachada.jpg', alt: 'Fachada em arcos de um edifício no centro de Curitiba, com a cafeteria The Best Coffee', obra: 'the-best-coffee' },
    apoio: { src: '/ensaio/ruffino-recepcao.jpg', alt: 'Escritório da Ruffino, com painel ripado e janela para o depósito', obra: 'reforma-comercial-ruffino' },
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
    foto: { src: '/ensaio/ruffino-reuniao.jpg', alt: 'Sala de reunião da Ruffino, com painel ripado e parede vermelha', obra: 'reforma-comercial-ruffino' },
    apoio: { src: '/ensaio/ruffino-salao.jpg', alt: 'Centro administrativo da Ruffino em uso', obra: 'reforma-comercial-ruffino' },
    linha: 'Você contrata quem executa. Nós coordenamos.',
    titulo: ['Você sabe onde', 'a obra está.'],
    texto: [
      'Toda compra relevante passa por no mínimo três orçamentos antes da sua aprovação. Os lançamentos do mês chegam reunidos num único pagamento, sem boleto avulso.',
      'Uma vez por semana você recebe um relatório com o que foi feito, o que vem a seguir e o avanço previsto ao lado do realizado. A gestão serve tanto para uma obra que já começou quanto para uma obra inteira com a Rimani.',
    ],
    lista: {
      titulo: 'O que vem no relatório',
      itens: ['Cronograma físico atualizado', 'Atividades da semana e da próxima', 'Mão de obra em campo, por função', 'Avanço previsto e realizado'],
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
