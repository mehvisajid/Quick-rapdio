/**
 * Banco de perguntas em português (pt-PT / pt-BR amigável) para o QuizRapido.
 * 64 perguntas distribuídas equilibradamente por 4 categorias.
 */

export const CATEGORIES = [
  'Conhecimentos Gerais',
  'Geografia',
  'Ciência',
  'História',
];

export const QUESTIONS = [
  // =========================================================================
  // CONHECIMENTOS GERAIS (16 perguntas)
  // =========================================================================
  {
    id: 'cg-01',
    category: 'Conhecimentos Gerais',
    question: 'Quantos dias tem um ano bissexto no calendário gregoriano?',
    options: ['364 dias', '365 dias', '366 dias', '367 dias'],
    correctIndex: 2,
    explanation: 'Um ano bissexto acrescenta o dia 29 de fevereiro, somando 366 dias.',
  },
  {
    id: 'cg-02',
    category: 'Conhecimentos Gerais',
    question: 'Qual é o idioma oficial com mais falantes nativos na América do Sul?',
    options: ['Espanhol', 'Português', 'Inglês', 'Francês'],
    correctIndex: 1,
    explanation: 'O português falado no Brasil representa mais de metade da população sul-americana.',
  },
  {
    id: 'cg-03',
    category: 'Conhecimentos Gerais',
    question: 'Quantas teclas tem normalmente um piano de concerto moderno?',
    options: ['76 teclas', '84 teclas', '88 teclas', '92 teclas'],
    correctIndex: 2,
    explanation: 'O piano padrão possui 88 teclas: 52 brancas e 36 pretas.',
  },
  {
    id: 'cg-04',
    category: 'Conhecimentos Gerais',
    question: 'Qual é a moeda oficial utilizada em Portugal e em grande parte da União Europeia?',
    options: ['Escudo', 'Euro', 'Libra', 'Franco'],
    correctIndex: 1,
    explanation: 'Portugal adotou o euro como moeda oficial em 1999, entrando em circulação física em 2002.',
  },
  {
    id: 'cg-05',
    category: 'Conhecimentos Gerais',
    question: 'Qual destes instrumentos musicais pertence à família das cordas?',
    options: ['Clarinete', 'Trompete', 'Violoncelo', 'Fagote'],
    correctIndex: 2,
    explanation: 'O violoncelo produz som através da vibração de quatro cordas friccionadas por um arco.',
  },
  {
    id: 'cg-06',
    category: 'Conhecimentos Gerais',
    question: 'Quantas cores compõem tradicionalmente os anéis da bandeira olímpica?',
    options: ['Quatro', 'Cinco', 'Seis', 'Sete'],
    correctIndex: 1,
    explanation: 'São cinco anéis entrelaçados (azul, amarelo, preto, verde e vermelho) sobre fundo branco.',
  },
  {
    id: 'cg-07',
    category: 'Conhecimentos Gerais',
    question: 'Quem pintou o famoso quadro "A Noite Estrelada"?',
    options: ['Claude Monet', 'Pablo Picasso', 'Vincent van Gogh', 'Salvador Dalí'],
    correctIndex: 2,
    explanation: 'Vincent van Gogh pintou "A Noite Estrelada" em 1889.',
  },
  {
    id: 'cg-08',
    category: 'Conhecimentos Gerais',
    question: 'Quantos minutos existem exatamente em três horas?',
    options: ['120 minutos', '150 minutos', '180 minutos', '210 minutos'],
    correctIndex: 2,
    explanation: 'Cada hora tem 60 minutos, logo 3 × 60 = 180 minutos.',
  },
  {
    id: 'cg-09',
    category: 'Conhecimentos Gerais',
    question: 'Qual é o nome do género literário que narra histórias em versos rimados ou livres?',
    options: ['Crónica', 'Poesia', 'Ensaio', 'Biografia'],
    correctIndex: 1,
    explanation: 'A poesia utiliza o verso e a musicalidade das palavras como forma de expressão.',
  },
  {
    id: 'cg-10',
    category: 'Conhecimentos Gerais',
    question: 'Qual é o desporto disputado no torneio de Wimbledon?',
    options: ['Golfe', 'Ténis', 'Críquete', 'Esgrima'],
    correctIndex: 1,
    explanation: 'Wimbledon é o torneio de ténis em relva mais antigo do mundo.',
  },
  {
    id: 'cg-11',
    category: 'Conhecimentos Gerais',
    question: 'Qual é a primeira letra do alfabeto grego?',
    options: ['Beta', 'Ómega', 'Alfa', 'Delta'],
    correctIndex: 2,
    explanation: 'Alfa (Α, α) abre o alfabeto grego, enquanto Ómega o encerra.',
  },
  {
    id: 'cg-12',
    category: 'Conhecimentos Gerais',
    question: 'De que árvore provém a cortiça utilizada em rolhas de garrafa?',
    options: ['Oliveira', 'Sobreiro', 'Pinheiro', 'Eucalipto'],
    correctIndex: 1,
    explanation: 'A cortiça é extraída da casca do sobreiro sem derrubar a árvore.',
  },
  {
    id: 'cg-13',
    category: 'Conhecimentos Gerais',
    question: 'Quantos jogadores de cada equipa entram em campo de início num jogo de futebol?',
    options: ['9 jogadores', '10 jogadores', '11 jogadores', '12 jogadores'],
    correctIndex: 2,
    explanation: 'Cada equipa joga com 11 elementos em campo, incluindo o guarda-redes/goleiro.',
  },
  {
    id: 'cg-14',
    category: 'Conhecimentos Gerais',
    question: 'Qual é o autor português da obra "Os Lusíadas"?',
    options: ['Fernando Pessoa', 'Eça de Queirós', 'Luís de Camões', 'José Saramago'],
    correctIndex: 2,
    explanation: 'Luís Vaz de Camões publicou o poema épico "Os Lusíadas" em 1572.',
  },
  {
    id: 'cg-15',
    category: 'Conhecimentos Gerais',
    question: 'Em informática, o que significa a sigla "URL"?',
    options: [
      'Unidade Rápida Local',
      'Localizador Uniforme de Recursos',
      'Rede Universal Livre',
      'Ligação Remota Única',
    ],
    correctIndex: 1,
    explanation: 'URL vem do inglês Uniform Resource Locator e identifica endereços na web.',
  },
  {
    id: 'cg-16',
    category: 'Conhecimentos Gerais',
    question: 'Qual é o café tradicional preparado sob alta pressão de água quente?',
    options: ['Cappuccino', 'Expresso', 'Mocha', 'Descafeinado'],
    correctIndex: 1,
    explanation: 'O café expresso é extraído rapidamente com água quente sob pressão.',
  },

  // =========================================================================
  // GEOGRAFIA (16 perguntas)
  // =========================================================================
  {
    id: 'geo-01',
    category: 'Geografia',
    question: 'Qual é o maior oceano do planeta Terra?',
    options: ['Oceano Atlântico', 'Oceano Índico', 'Oceano Pacífico', 'Oceano Ártico'],
    correctIndex: 2,
    explanation: 'O Oceano Pacífico cobre cerca de um terço da superfície terrestre.',
  },
  {
    id: 'geo-02',
    category: 'Geografia',
    question: 'Qual é a capital da Austrália?',
    options: ['Sydney', 'Melbourne', 'Camberra', 'Brisbane'],
    correctIndex: 2,
    explanation: 'Camberra foi escolhida como capital australiana em 1908.',
  },
  {
    id: 'geo-03',
    category: 'Geografia',
    question: 'Em que continente fica o deserto do Saara?',
    options: ['Ásia', 'África', 'América do Sul', 'Oceania'],
    correctIndex: 1,
    explanation: 'O Saara estende-se pelo norte de África por mais de 9 milhões de km².',
  },
  {
    id: 'geo-04',
    category: 'Geografia',
    question: 'Qual é o rio que banha a cidade de Lisboa?',
    options: ['Rio Douro', 'Rio Mondego', 'Rio Tejo', 'Rio Guadiana'],
    correctIndex: 2,
    explanation: 'O rio Tejo nasce em Espanha e desagua no Oceano Atlântico junto a Lisboa.',
  },
  {
    id: 'geo-05',
    category: 'Geografia',
    question: 'Qual é o país mais populoso da América do Sul?',
    options: ['Argentina', 'Colômbia', 'Brasil', 'Peru'],
    correctIndex: 2,
    explanation: 'O Brasil ultrapassa os 200 milhões de habitantes, liderando a América do Sul.',
  },
  {
    id: 'geo-06',
    category: 'Geografia',
    question: 'Em que cordilheira se situa o Monte Evereste?',
    options: ['Andes', 'Alpes', 'Himalaias', 'Rochosas'],
    correctIndex: 2,
    explanation: 'O Evereste atinge 8 848 metros de altitude na cordilheira dos Himalaias.',
  },
  {
    id: 'geo-07',
    category: 'Geografia',
    question: 'Qual é a capital do Canadá?',
    options: ['Toronto', 'Vancouver', 'Otava', 'Montreal'],
    correctIndex: 2,
    explanation: 'Otava (Ottawa) é a capital federal do Canadá desde 1857.',
  },
  {
    id: 'geo-08',
    category: 'Geografia',
    question: 'Qual destes países NÃO tem fronteira terrestre com o Brasil?',
    options: ['Uruguai', 'Paraguai', 'Chile', 'Bolívia'],
    correctIndex: 2,
    explanation: 'Na América do Sul, apenas o Chile e o Equador não fazem fronteira com o Brasil.',
  },
  {
    id: 'geo-09',
    category: 'Geografia',
    question: 'Qual é o arquipélago português situado mais a oeste no Oceano Atlântico?',
    options: ['Madeira', 'Açores', 'Cabo Verde', 'Berlengas'],
    correctIndex: 1,
    explanation: 'Os Açores são compostos por nove ilhas vulcânicas no meio do Atlântico Norte.',
  },
  {
    id: 'geo-10',
    category: 'Geografia',
    question: 'Qual é o menor país do mundo em área territorial?',
    options: ['Mónaco', 'San Marino', 'Vaticano', 'Liechtenstein'],
    correctIndex: 2,
    explanation: 'A Cidade do Vaticano ocupa apenas cerca de 0,49 quilómetros quadrados.',
  },
  {
    id: 'geo-11',
    category: 'Geografia',
    question: 'Qual é a capital do Japão?',
    options: ['Quioto', 'Osaka', 'Tóquio', 'Sapporo'],
    correctIndex: 2,
    explanation: 'Tóquio tornou-se a capital japonesa em 1868, substituindo Quioto.',
  },
  {
    id: 'geo-12',
    category: 'Geografia',
    question: 'Que linha imaginária divide a Terra em Hemisfério Norte e Hemisfério Sul?',
    options: ['Meridiano de Greenwich', 'Equador', 'Trópico de Câncer', 'Círculo Polar Ártico'],
    correctIndex: 1,
    explanation: 'A linha do Equador está a 0° de latitude, dividindo os dois hemisférios.',
  },
  {
    id: 'geo-13',
    category: 'Geografia',
    question: 'Qual é a língua oficial falada em Angola e Moçambique?',
    options: ['Francês', 'Inglês', 'Português', 'Espanhol'],
    correctIndex: 2,
    explanation: 'Ambos os países integram a Comunidade dos Países de Língua Portuguesa (CPLP).',
  },
  {
    id: 'geo-14',
    category: 'Geografia',
    question: 'Qual é o maior país do mundo em extensão territorial?',
    options: ['Canadá', 'China', 'Estados Unidos', 'Rússia'],
    correctIndex: 3,
    explanation: 'A Rússia estende-se pela Europa e pela Ásia com mais de 17 milhões de km².',
  },
  {
    id: 'geo-15',
    category: 'Geografia',
    question: 'Em que país europeu fica a cidade do Porto?',
    options: ['Espanha', 'Portugal', 'Itália', 'França'],
    correctIndex: 1,
    explanation: 'O Porto é a segunda maior cidade de Portugal, situada na foz do rio Douro.',
  },
  {
    id: 'geo-16',
    category: 'Geografia',
    question: 'Qual é o ponto mais alto de Portugal continental?',
    options: ['Serra da Estrela', 'Serra do Gerês', 'Serra de Sintra', 'Serra da Arrábida'],
    correctIndex: 0,
    explanation: 'A Torre, na Serra da Estrela, atinge 1 993 metros de altitude.',
  },

  // =========================================================================
  // CIÊNCIA (16 perguntas)
  // =========================================================================
  {
    id: 'cie-01',
    category: 'Ciência',
    question: 'Qual é o símbolo químico da água?',
    options: ['CO₂', 'H₂O', 'O₂', 'NaCl'],
    correctIndex: 1,
    explanation: 'Cada molécula de água é formada por dois átomos de hidrogénio e um de oxigénio.',
  },
  {
    id: 'cie-02',
    category: 'Ciência',
    question: 'Qual é o planeta mais próximo do Sol no Sistema Solar?',
    options: ['Vénus', 'Marte', 'Mercúrio', 'Terra'],
    correctIndex: 2,
    explanation: 'Mercúrio orbita o Sol a uma distância média de cerca de 58 milhões de km.',
  },
  {
    id: 'cie-03',
    category: 'Ciência',
    question: 'Qual é o maior órgão externo do corpo humano?',
    options: ['Fígado', 'Pulmão', 'Pele', 'Coração'],
    correctIndex: 2,
    explanation: 'A pele protege o organismo, regula a temperatura e cobre todo o corpo.',
  },
  {
    id: 'cie-04',
    category: 'Ciência',
    question: 'Que gás as plantas absorvem principalmente para realizar a fotossíntese?',
    options: ['Azoto', 'Dióxido de carbono', 'Hélio', 'Metano'],
    correctIndex: 1,
    explanation: 'As plantas absorvem dióxido de carbono (CO₂) e libertam oxigénio.',
  },
  {
    id: 'cie-05',
    category: 'Ciência',
    question: 'Quantos ossos tem aproximadamente o esqueleto de um ser humano adulto?',
    options: ['156 ossos', '186 ossos', '206 ossos', '246 ossos'],
    correctIndex: 2,
    explanation: 'Um adulto possui 206 ossos após a fusão de alguns ossos da infância.',
  },
  {
    id: 'cie-06',
    category: 'Ciência',
    question: 'A que temperatura ferve a água pura ao nível do mar?',
    options: ['80 °C', '90 °C', '100 °C', '110 °C'],
    correctIndex: 2,
    explanation: 'À pressão atmosférica padrão, a água entra em ebulição aos 100 °C.',
  },
  {
    id: 'cie-07',
    category: 'Ciência',
    question: 'Qual é o metal que se encontra no estado líquido à temperatura ambiente?',
    options: ['Chumbo', 'Mercúrio', 'Alumínio', 'Ferro'],
    correctIndex: 1,
    explanation: 'O mercúrio funde a −38,8 °C, mantendo-se líquido à temperatura ambiente.',
  },
  {
    id: 'cie-08',
    category: 'Ciência',
    question: 'Qual é a força que mantém os planetas em órbita ao redor do Sol?',
    options: ['Magnetismo', 'Gravidade', 'Fricção', 'Eletricidade'],
    correctIndex: 1,
    explanation: 'A atração gravitacional mantém os planetas nas respetivas órbitas.',
  },
  {
    id: 'cie-09',
    category: 'Ciência',
    question: 'Qual é o nome do satélite natural da Terra?',
    options: ['Fobos', 'Titã', 'Lua', 'Europa'],
    correctIndex: 2,
    explanation: 'A Lua é o único satélite natural permanente da Terra.',
  },
  {
    id: 'cie-10',
    category: 'Ciência',
    question: 'Que tipo de sangue é conhecido como dador universal de glóbulos vermelhos?',
    options: ['AB+', 'O−', 'A+', 'B−'],
    correctIndex: 1,
    explanation: 'O sangue O negativo não possui antigénios A, B nem fator Rh na membrana.',
  },
  {
    id: 'cie-11',
    category: 'Ciência',
    question: 'Qual é a velocidade aproximada da luz no vácuo?',
    options: ['30 000 km/s', '150 000 km/s', '300 000 km/s', '600 000 km/s'],
    correctIndex: 2,
    explanation: 'A luz viaja a cerca de 299 792 quilómetros por segundo no vácuo.',
  },
  {
    id: 'cie-12',
    category: 'Ciência',
    question: 'Que partícula subatómica possui carga elétrica negativa?',
    options: ['Protão', 'Neutrão', 'Eletrão', 'Fotão'],
    correctIndex: 2,
    explanation: 'O eletrão tem carga negativa, enquanto o protão tem carga positiva.',
  },
  {
    id: 'cie-13',
    category: 'Ciência',
    question: 'Qual é o maior planeta do Sistema Solar?',
    options: ['Saturno', 'Júpiter', 'Úrano', 'Neptuno'],
    correctIndex: 1,
    explanation: 'Júpiter é um gigante gasoso com mais massa do que todos os outros planetas juntos.',
  },
  {
    id: 'cie-14',
    category: 'Ciência',
    question: 'Que vitamina é produzida pela pele humana quando exposta à luz solar?',
    options: ['Vitamina A', 'Vitamina C', 'Vitamina D', 'Vitamina K'],
    correctIndex: 2,
    explanation: 'A radiação UVB estimula a síntese de vitamina D na pele.',
  },
  {
    id: 'cie-15',
    category: 'Ciência',
    question: 'Qual é o símbolo químico do ouro na tabela periódica?',
    options: ['Ag', 'Au', 'Fe', 'Cu'],
    correctIndex: 1,
    explanation: 'Au vem do latim aurum, que significa ouro.',
  },
  {
    id: 'cie-16',
    category: 'Ciência',
    question: 'Qual destes animais é um mamífero marinho?',
    options: ['Tubarão-branco', 'Golfinho', 'Polvo', 'Atum'],
    correctIndex: 1,
    explanation: 'O golfinho respira ar por pulmões e amamenta as crias.',
  },

  // =========================================================================
  // HISTÓRIA (16 perguntas)
  // =========================================================================
  {
    id: 'his-01',
    category: 'História',
    question: 'Em que ano chegou a frota de Pedro Álvares Cabral ao Brasil?',
    options: ['1492', '1498', '1500', '1510'],
    correctIndex: 2,
    explanation: 'A esquadra portuguesa aportou na costa da Bahia em abril de 1500.',
  },
  {
    id: 'his-02',
    category: 'História',
    question: 'Quem foi o primeiro rei de Portugal?',
    options: ['D. Dinis', 'D. Afonso Henriques', 'D. João I', 'D. Sancho I'],
    correctIndex: 1,
    explanation: 'D. Afonso Henriques afirmou-se como primeiro rei português no século XII.',
  },
  {
    id: 'his-03',
    category: 'História',
    question: 'Em que cidade ocorreu a Revolução dos Cravos em 25 de abril de 1974?',
    options: ['Coimbra', 'Lisboa', 'Faro', 'Braga'],
    correctIndex: 1,
    explanation: 'O movimento militar em Lisboa restaurou a democracia em Portugal em 1974.',
  },
  {
    id: 'his-04',
    category: 'História',
    question: 'Que civilização antiga construiu as grandes pirâmides de Gizé?',
    options: ['Mesopotâmia', 'Grécia Antiga', 'Egito Antigo', 'Império Romano'],
    correctIndex: 2,
    explanation: 'As pirâmides de Gizé foram erguidas no Egito há mais de 4 500 anos.',
  },
  {
    id: 'his-05',
    category: 'História',
    question: 'Qual navegador português liderou a primeira viagem marítima até à Índia?',
    options: ['Bartolomeu Dias', 'Vasco da Gama', 'Fernão de Magalhães', 'Diogo Cão'],
    correctIndex: 1,
    explanation: 'Vasco da Gama alcançou Calecute, na Índia, em maio de 1498.',
  },
  {
    id: 'his-06',
    category: 'História',
    question: 'Em que ano o ser humano pisou a Lua pela primeira vez na missão Apollo 11?',
    options: ['1965', '1969', '1972', '1975'],
    correctIndex: 1,
    explanation: 'Neil Armstrong e Buzz Aldrin pousaram na Lua em julho de 1969.',
  },
  {
    id: 'his-07',
    category: 'História',
    question: 'Quem inventou a prensa de tipos móveis na Europa por volta de 1450?',
    options: ['Leonardo da Vinci', 'Johannes Gutenberg', 'Galileu Galilei', 'Isaac Newton'],
    correctIndex: 1,
    explanation: 'A prensa de Gutenberg revolucionou a impressão e a difusão de livros.',
  },
  {
    id: 'his-08',
    category: 'História',
    question: 'Em que ano foi proclamada a Independência do Brasil?',
    options: ['1808', '1822', '1850', '1889'],
    correctIndex: 1,
    explanation: 'A independência brasileira foi proclamada a 7 de setembro de 1822.',
  },
  {
    id: 'his-09',
    category: 'História',
    question: 'Qual foi o grande conflito europeu e mundial que terminou em 1945?',
    options: [
      'Primeira Guerra Mundial',
      'Guerra Fria',
      'Segunda Guerra Mundial',
      'Guerra dos Cem Anos',
    ],
    correctIndex: 2,
    explanation: 'A Segunda Guerra Mundial decorreu de 1939 a 1945.',
  },
  {
    id: 'his-10',
    category: 'História',
    question: 'Em que país começou a Revolução Industrial no século XVIII?',
    options: ['França', 'Alemanha', 'Reino Unido', 'Itália'],
    correctIndex: 2,
    explanation: 'A mecanização têxtil e a máquina a vapor iniciaram-se na Grã-Bretanha.',
  },
  {
    id: 'his-11',
    category: 'História',
    question: 'Que cidade antiga foi preservada pelas cinzas do vulcão Vesúvio no ano 79 d.C.?',
    options: ['Atenas', 'Pompeia', 'Cartago', 'Esparta'],
    correctIndex: 1,
    explanation: 'A erupção do Vesúvio soterrou Pompeia e Herculano no sul de Itália.',
  },
  {
    id: 'his-12',
    category: 'História',
    question: 'Quem foi a cientista pioneira que venceu dois Prémios Nobel em áreas diferentes?',
    options: ['Rosalind Franklin', 'Marie Curie', 'Ada Lovelace', 'Jane Goodall'],
    correctIndex: 1,
    explanation: 'Marie Curie recebeu o Nobel da Física (1903) e o Nobel da Química (1911).',
  },
  {
    id: 'his-13',
    category: 'História',
    question: 'Qual muro simbólico caiu em Berlim no ano de 1989?',
    options: ['Muro de Adriano', 'Muro de Berlim', 'Muralha da China', 'Muro Ocidental'],
    correctIndex: 1,
    explanation: 'A queda do Muro de Berlim em novembro de 1989 marcou o fim da divisão alemã.',
  },
  {
    id: 'his-14',
    category: 'História',
    question: 'Em que ano foi implantada a República em Portugal?',
    options: ['1890', '1910', '1926', '1974'],
    correctIndex: 1,
    explanation: 'A República Portuguesa foi proclamada a 5 de outubro de 1910.',
  },
  {
    id: 'his-15',
    category: 'História',
    question: 'Qual foi o navegador português que iniciou a primeira viagem de circum-navegação do globo?',
    options: ['Diogo Silves', 'Fernão de Magalhães', 'Pedro Teixeira', 'Gil Eanes'],
    correctIndex: 1,
    explanation: 'Fernão de Magalhães partiu em 1519 numa expedição que completou a volta ao mundo.',
  },
  {
    id: 'his-16',
    category: 'História',
    question: 'Que antigo documento assinado em 1215 limitou o poder do rei em Inglaterra?',
    options: ['Carta das Nações', 'Magna Carta', 'Tratado de Tordesilhas', 'Código Napoleónico'],
    correctIndex: 1,
    explanation: 'A Magna Carta lançou bases importantes para os direitos constitucionais.',
  },
];

/**
 * Baralha uma lista usando o algoritmo Fisher-Yates sem alterar o array original.
 * @template T
 * @param {T[]} list
 * @returns {T[]}
 */
export function shuffleList(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Obtém um baralho de perguntas baralhado para a categoria escolhida.
 * @param {string} category
 */
export function getDeckForCategory(category) {
  const filtered =
    category === 'todas'
      ? QUESTIONS
      : QUESTIONS.filter((item) => item.category === category);
  return shuffleList(filtered);
}
