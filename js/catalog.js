/* =============================================================================
   Fashion+ — Catálogo central de produtos (demonstrativo)
   Estrutura de dados única e reutilizável para páginas de categoria, vitrines e
   futuros contextos (páginas de produto, campanhas). Cada item traz os campos
   necessários para exibição e para os filtros (tipo, tamanho, cor, preço).
   Esta etapa cadastra a categoria "Feminino". Outras categorias poderão ser
   acrescentadas ao mesmo array no futuro, sem duplicar a estrutura.
   ============================================================================= */
var FASHION_PLUS_CATALOG = [
  {
    id: "fem-vestido-ametista",
    name: "Vestido Midi Ametista",
    category: "Feminino",
    type: "Vestido",
    color: "Roxo",
    price: 329.90,
    sizes: ["P", "M", "G"],
    image: "assets/img/products/vestido-longo.jpg",
    alt: "Vestido roxo ametista em tecido fluido",
    novidade: false
  },
  {
    id: "fem-vestido-verde",
    name: "Vestido Esvoaçante Verde",
    category: "Feminino",
    type: "Vestido",
    color: "Verde",
    price: 289.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/vestido-verde.jpg",
    alt: "Vestido longo verde esvoaçante de manga longa",
    novidade: true
  },
  {
    id: "fem-vestido-preto",
    name: "Vestido Midi Preto",
    category: "Feminino",
    type: "Vestido",
    color: "Preto",
    price: 349.90,
    sizes: ["P", "M", "G", "GG"],
    image: "assets/img/products/vestido-preto.jpg",
    alt: "Vestido midi preto com fenda lateral",
    novidade: false
  },
  {
    id: "fem-sobretudo",
    name: "Sobretudo Oversized",
    category: "Feminino",
    type: "Casaco",
    color: "Off-white",
    price: 489.90,
    sizes: ["M", "G", "GG"],
    image: "assets/img/products/sobretudo-feminino.jpg",
    alt: "Sobretudo off-white de alfaiataria oversized",
    novidade: false
  },
  {
    id: "fem-blazer",
    name: "Blazer Alfaiataria",
    category: "Feminino",
    type: "Blazer",
    color: "Preto",
    price: 399.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/blazer-alfaiataria.jpg",
    alt: "Blazer preto de alfaiataria com botões",
    novidade: true
  },
  {
    id: "fem-camisa-linho",
    name: "Camisa de Linho",
    category: "Feminino",
    type: "Camisa",
    color: "Off-white",
    price: 199.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/camisa-feminina.jpg",
    alt: "Camisa de linho branca com botões de madeira",
    novidade: false
  },
  {
    id: "fem-blusa-ombro",
    name: "Blusa Ombro a Ombro",
    category: "Feminino",
    type: "Blusa",
    color: "Azul",
    price: 149.90,
    sizes: ["P", "M", "G"],
    image: "assets/img/products/blusa-azul.jpg",
    alt: "Blusa azul-clara ombro a ombro",
    novidade: true
  },
  {
    id: "fem-saia-midi",
    name: "Saia Midi Texturizada",
    category: "Feminino",
    type: "Saia",
    color: "Off-white",
    price: 219.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/saia-midi.jpg",
    alt: "Saia midi off-white texturizada",
    novidade: false
  },
  {
    id: "fem-calca-linho",
    name: "Calça de Linho",
    category: "Feminino",
    type: "Calça",
    color: "Marrom",
    price: 259.90,
    sizes: ["P", "M", "G", "GG"],
    image: "assets/img/products/calca-linho.jpg",
    alt: "Calça de linho marrom com cordão",
    novidade: false
  },
  {
    id: "fem-sueter-tricot",
    name: "Suéter de Tricô",
    category: "Feminino",
    type: "Tricô",
    color: "Cinza",
    price: 259.90,
    sizes: ["P", "M", "G", "GG"],
    image: "assets/img/products/sueter-tricot.jpg",
    alt: "Suéter de tricô creme em malha canelada",
    novidade: false
  },
  {
    id: "fem-cardiga-tricot",
    name: "Cardigã de Tricô",
    category: "Feminino",
    type: "Tricô",
    color: "Off-white",
    price: 279.90,
    sizes: ["P", "M", "G"],
    image: "assets/img/products/cardiga-tricot.jpg",
    alt: "Cardigã de tricô creme de botões",
    novidade: true
  },
  {
    id: "fem-macacao-halter",
    name: "Macacão Halter",
    category: "Feminino",
    type: "Macacão",
    color: "Azul",
    price: 369.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/macacao.jpg",
    alt: "Macacão halter azul-petróleo",
    novidade: false
  },
  {
    id: "fem-top-performance",
    name: "Top Performance",
    category: "Feminino",
    type: "Top",
    color: "Cinza",
    price: 139.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/top-performance.jpg",
    alt: "Top esportivo cavado em malha grafite com estampa dourada",
    novidade: true
  },
  {
    id: "fem-legging-move",
    name: "Legging Move",
    category: "Feminino",
    type: "Legging",
    color: "Preto",
    price: 169.90,
    sizes: ["PP", "P", "M", "G", "GG"],
    image: "assets/img/products/legging-move.jpg",
    alt: "Legging preta de cintura alta em tecido de alta compressão",
    novidade: true
  },
  {
    id: "fem-tricot-texturizado",
    name: "Tricô Texturizado",
    category: "Feminino",
    type: "Tricô",
    color: "Off-white",
    price: 289.90,
    sizes: ["P", "M", "G"],
    image: "assets/img/products/tricot-texturizado.jpg",
    alt: "Tricô creme de malha texturizada e gola alta",
    novidade: true
  },
  {
    id: "fem-jaqueta-utility",
    name: "Jaqueta Utility",
    category: "Feminino",
    type: "Jaqueta",
    color: "Verde",
    price: 329.90,
    sizes: ["P", "M", "G", "GG"],
    image: "assets/img/products/jaqueta-utility.jpg",
    alt: "Jaqueta utilitária verde-oliva com bolsos frontais",
    novidade: true
  },
  {
    id: "fem-calca-jeans",
    name: "Calça Jeans Reta",
    category: "Feminino",
    type: "Jeans",
    color: "Azul",
    price: 229.90,
    sizes: ["PP", "P", "M", "G", "GG"],
    image: "assets/img/products/calca-jeans.jpg",
    alt: "Calça jeans azul de modelagem reta e lavagem média",
    novidade: false
  },
  {
    id: "fem-blusa-cetim",
    name: "Blusa de Cetim",
    category: "Feminino",
    type: "Blusa",
    color: "Vermelho",
    price: 169.90,
    sizes: ["PP", "P", "M", "G"],
    image: "assets/img/products/blusa-cetim.jpg",
    alt: "Blusa de cetim vermelha com decote em V",
    novidade: false
  },
  {
    id: "fem-camisa-estruturada",
    name: "Camisa Estruturada",
    category: "Feminino",
    type: "Camisa",
    color: "Off-white",
    price: 219.90,
    sizes: ["PP", "P", "M", "G", "GG"],
    image: "assets/img/products/camisa-estruturada.jpg",
    alt: "Camisa estruturada off-white de modelagem ampla",
    novidade: false
  },
  {
    id: "fem-vestido-caramelo",
    name: "Vestido Midi Caramelo",
    category: "Feminino",
    type: "Vestido",
    color: "Bege",
    price: 299.90,
    sizes: ["P", "M", "G"],
    image: "assets/img/products/vestido-caramelo.jpg",
    alt: "Vestido midi transpassado em tom caramelo com botão lateral",
    novidade: false
  }
];
