/**
 * Conteúdo das quatro páginas de serviço.
 *
 * As quatro têm a mesma estrutura, de propósito (layouts/Servico.astro): foto
 * com a obra identificada, frase, dois parágrafos e quatro itens. Só o conteúdo muda.
 */

export const servicos = {
  'construcao-do-zero': {
    // Trocar pela foto de uma obra do zero quando houver uma concluída.
    foto: { src: '/ensaio/apto-varanda.jpg', alt: 'Varanda do Apartamento 301, com bancada clara e vista da cidade', obra: 'apartamento-301' },
    linha: 'Casas e espaços comerciais novos.',
    titulo: ['Uma boa construção', 'começa no terreno.'],
    texto: [
      'Construímos casas e espaços comerciais, do terreno à entrega. Topografia, projetos e locação da obra vêm primeiro, porque definem a fundação, os níveis e tudo o que sobe depois.',
      'O método construtivo é escolhido para cada projeto, conforme o terreno, o prazo e o orçamento. O planejamento organiza etapas, compras e equipes, e você acompanha o avanço toda semana.',
    ],
    lista: {
      titulo: 'Como conduzimos',
      itens: ['Topografia e locação da obra', 'Método construtivo adequado ao projeto', 'Planejamento de etapas, compras e equipes', 'Engenheiro responsável do terreno à entrega'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero um orçamento para construir.',
  },

  'reforma-retrofit': {
    foto: { src: '/ensaio/apto-sala.jpg', alt: 'Sala do Apartamento 301 depois da reforma, com painel marmorizado, luz embutida e varanda envidraçada', obra: 'apartamento-301' },
    linha: 'Casas, apartamentos, lojas e escritórios.',
    titulo: ['Primeiro a visita,', 'depois o orçamento.'],
    texto: [
      'Vamos ao imóvel antes de falar em preço. Olhamos a estrutura, as instalações e os sinais de problema antigo, e comparamos o projeto com o que foi construído.',
      'Da visita sai um orçamento discriminado, com o que está incluso e o que fica de fora. A reforma pode ser contratada por empreitada, com valor fechado para esse escopo, ou por administração, em que você paga o custo real da obra mais uma taxa.',
    ],
    lista: {
      titulo: 'O que reformamos',
      itens: ['Casas e apartamentos, do piso à marcenaria', 'Lojas e escritórios, com a data de abertura no cronograma', 'Instalações elétricas e hidráulicas', 'Unidades em condomínio, conforme as normas do edifício'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero um orçamento de reforma.',
  },

  'regularizacao-tecnica': {
    foto: { src: '/ensaio/cafe-fachada.jpg', alt: 'Fachada em arcos de um edifício no centro de Curitiba, com a cafeteria The Best Coffee', obra: 'the-best-coffee' },
    linha: 'Projeto, alvará e responsabilidade técnica.',
    titulo: ['Da obra irregular', 'ao alvará em dia.'],
    texto: [
      'Começamos pelo que já existe: projeto, alvará, notas fiscais e o que foi de fato construído. Com isso montamos um plano de regularização, com as etapas e o prazo de cada uma.',
      'Se o responsável técnico anterior saiu, assumimos a responsabilidade, fazemos os memoriais, adequamos o projeto e conduzimos o processo na prefeitura, na Sanepar e na Copel. Você pode contratar só a regularização, mesmo que a obra seja de outra empresa.',
    ],
    lista: {
      titulo: 'Situações que resolvemos',
      itens: ['Tem alvará, mas não tem projeto aprovado', 'A obra foi executada diferente do projeto', 'Faltam notas fiscais ou documentos da obra', 'O responsável técnico deixou a obra'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e preciso regularizar uma obra.',
  },

  'gestao-de-obras': {
    foto: { src: '/ensaio/ruffino-salao.jpg', alt: 'Salão administrativo da Ruffino, com piso de madeira e forro modular', obra: 'reforma-comercial-ruffino' },
    linha: 'Obra por administração.',
    titulo: ['Você paga o custo real', 'e vê cada nota.'],
    texto: [
      'Na obra por administração, cada material e cada serviço é pago pelo custo real, com nota fiscal em seu nome, e a Rimani recebe uma taxa sobre esse custo. Cuidamos do planejamento, das compras, das equipes e da documentação.',
      'Nas compras maiores, apresentamos pelo menos três cotações com a nossa recomendação, e a escolha é sua. Desconto de fornecedor fica com você. Também assumimos a gestão de obras que já começaram.',
    ],
    lista: {
      titulo: 'O que você recebe',
      itens: ['Relatório com fotos, toda semana', 'Cronograma previsto e realizado, a cada quinze dias', 'Gastos por etapa e por nota fiscal, todo mês', 'Projeção do custo final, atualizada todo mês'],
    },
    mensagem: 'Olá! Vim pelo site da Rimani e quero saber sobre gestão de obra.',
  },
};
