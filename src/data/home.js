/** Conteúdo da página inicial. Só fatos já publicados ou do guia de marca. */
export const home = {
  titulo: 'A leveza que só existe quando tudo está bem estruturado.',
  oferta:
    'Construção, reforma e retrofit em Curitiba. Um engenheiro responde pela sua obra, do diagnóstico em campo à entrega.',
  whatsapp: 'Olá! Vim pelo site da Rimani e quero um orçamento para a minha obra.',
  abertura: {
    src: '/home/abertura.jpg',
    alt: 'Sala, cozinha e varanda integradas do Apartamento 301, com marcenaria e iluminação embutida',
    obra: { nome: 'Apartamento 301', slug: 'apartamento-301' },
  },
  entrega: {
    titulo: 'A obra em preto e branco. A cor chega na entrega.',
    texto:
      'A mesma sala do Apartamento Bigorrilho, durante a obra e pronta. Elétrica e hidráulica foram refeitas antes de qualquer acabamento.',
    antes: '/home/bigorrilho-obra.jpg',
    depois: '/home/bigorrilho-entrega.jpg',
    altAntes: 'Sala em obra, com o piso protegido e as instalações abertas no teto',
    altDepois: 'A mesma sala entregue, com piso novo, iluminação embutida e pintura',
    slug: 'apartamento-bigorrilho',
  },
  servicos: { titulo: 'O que a Rimani faz' },
  engenheiro: {
    titulo: 'Responsabilidade não se terceiriza.',
    texto: [
      'Quem assina a sua obra é quem acompanha a sua obra. A responsabilidade técnica é direta, com ART emitida e seguro contratado antes do início.',
      'Você recebe um relatório por semana, com fotos e o avanço previsto ao lado do realizado. Se algo pede atenção, você fica sabendo antes de virar problema.',
    ],
    foto: '/obras/dns-06.jpg',
    alt: 'Pessoa em movimento dentro de um apartamento em obra, diante da janela',
  },
  metodo: { titulo: 'Toda obra segue a mesma ordem.', texto: 'Prazo é uma forma de respeito, e começa no planejamento.' },
  obras: { titulo: 'Obras' },
  cta: { titulo: 'Vamos olhar a sua obra de perto.' },
};
