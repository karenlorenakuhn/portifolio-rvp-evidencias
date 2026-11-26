/* Conteúdo compartilhado pelos scripts (textos da dinâmica, ordem, nomes). */
window.RPV = window.RPV || {};

window.RPV.dinamica = {
  ordem: ['quero', 'posso', 'devo', 'consciencia'],
  /* Fotos reais da aula 04 que aparecem na tela do celular (se existirem) */
  fotos: { quero: 'aula04/foto-02', posso: 'aula04/foto-03', devo: 'aula04/foto-05', consciencia: 'aula04/foto-04' },
  estados: {
    quero: {
      word: 'Quero', sub: 'DESEJOS E VONTADES',
      note: 'Aquilo que desperta nossa vontade e interesse imediato — o impulso inicial de toda escolha.',
      bg: '#4e1a14'
    },
    posso: {
      word: 'Posso', sub: 'LIMITES E CAPACIDADES',
      note: 'O que está dentro das nossas possibilidades técnicas, legais e reais sem ultrapassar fronteiras.',
      bg: '#df4b13'
    },
    devo: {
      word: 'Devo', sub: 'RESPONSABILIDADES',
      note: 'O critério ético e moral que orienta nossas decisões pelo bem coletivo e integridade profissional.',
      bg: '#8b2316'
    },
    consciencia: {
      word: 'Consciência', sub: 'SÍNTESE HUMANA',
      note: 'O equilíbrio lúcido entre desejo, possibilidade e dever que transforma escolhas em caráter.',
      bg: '#381410'
    }
  }
};

window.RPV.video = {
  aulaId: 'aula09',
  pasta: 'assets/videos/aula09/',
  arquivoSugerido: 'assets/videos/aula09/parodia.mp4',
  capaSugerida: 'assets/images/aula09/video-capa.jpg',
  data: '04/11/2026'
};

/* Texto alternativo (acessibilidade) de cada foto, na ordem dos espaços */
window.RPV.alts = {
  'aula02/foto-01': 'Sala de aula com projetores no teto e a turma ao fundo',
  'aula02/foto-02': 'Colegas sentados em grupo, sorrindo, durante a atividade',
  'aula02/foto-03': 'Estante vermelha com livros',
  'aula02/foto-04': 'Cachorro branco sorrindo ao lado de uma flor rosa',
  'aula02/foto-05': 'Ilustração de três crianças abraçadas sobre fundo vermelho',
  'aula02/foto-06': 'Definição da palavra felicidade em um dicionário',
  'aula03/foto-01': 'Professor ao lado do quadro com a frase “Felicidade não é uma meta” projetada',
  'aula03/foto-02': 'Slide projetado com o retrato de um homem e o número 80',
  'aula03/foto-03': 'Palestrante em um vídeo projetado na tela',
  'aula03/foto-04': 'Slide projetado com uma oficina da Mercedes-Benz e um carro antigo',
  'aula03/foto-05': 'Pôr do sol sobre um lago',
  'aula03/foto-06': 'Bolso de uma blusa vermelha com um rosto sorridente bordado',
  'aula04/foto-01': 'Professor segurando um tabuleiro de xadrez e uma caixa de dominó',
  'aula04/foto-02': 'Estampa de tabuleiro de xadrez distorcido em vinho e creme',
  'aula04/foto-03': 'Peças de xadrez sobre um tabuleiro',
  'aula04/foto-04': 'Nuvem de palavras sobre ética, com conduta, respeito, responsabilidade, integridade e justiça',
  'aula04/foto-05': 'Ilustração de uma pessoa caminhando por um corredor em direção a uma porta iluminada',
  'aula04/foto-06': 'Turma sentada em fileira na sala de aula',
  'aula05/foto-01': 'Grupo de colegas sentados em uma bancada com computadores',
  'aula05/foto-02': 'Tela de computador com um livro em inglês aberto',
  'aula05/foto-03': 'Notebook sobre uma mesa escura',
  'aula05/foto-04': 'Arte abstrata em tons de vermelho e laranja',
  'aula05/foto-05': 'Colegas em um elevador, uma delas tirando foto no espelho',
  'aula05/foto-06': 'Grade de linhas claras sobre fundo preto',
  'aula08/foto-01': 'Turma reunida na sala de aula',
  'aula08/foto-02': 'Cinco colegas sentadas de costas, diante de uma tela',
  'aula08/foto-03': 'Microfone preto com contorno branco',
  'aula08/foto-04': 'Letreiro com a palavra Music em recortes de jornal',
  'aula08/foto-05': 'Ilustração do Snoopy tocando guitarra sobre fundo vinho',
  'aula08/foto-06': 'Gato de óculos escuros tocando em uma vitrola',
  'aula09/foto-01': 'Palco de um programa musical com uma grande letra V iluminada',
  'aula09/foto-02': 'Três colegas sentadas em cadeiras na sala de aula',
  'aula09/foto-03': 'Sala de aula vista do fundo, com alunos sentados',
  'aula09/foto-04': 'Azulejos coloridos em tons de vermelho, laranja, verde e azul',
  'aula09/foto-05': 'Parede de fitas cassete'
};
