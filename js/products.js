/* =============================================================================
   Fashion+ — Catálogo demonstrativo (Sprint 1 · seção Novidades)
   Fonte de dados fictícia e estática, apenas para alimentar os cards da vitrine.
   Não é um sistema de catálogo: é uma lista de dados demo (nome, preço,
   categoria e referência da imagem). Pode ser substituída/expandida depois.
   ============================================================================= */
var FASHION_PLUS_PRODUCTS = [
  {
    id: "vestido-midi-ametista",
    name: "Vestido Midi Ametista",
    category: "Feminino",
    price: 329.90,
    image: "assets/img/products/vestido-longo.jpg",
    alt: "Vestido midi roxo de manga longa com estampa discreta"
  },
  {
    id: "sobretudo-oversized",
    name: "Sobretudo Oversized",
    category: "Feminino",
    price: 489.90,
    image: "assets/img/products/sobretudo-feminino.jpg",
    alt: "Sobretudo off-white de alfaiataria em modelagem ampla"
  },
  {
    id: "camisa-algodao",
    name: "Camisa de Algodão",
    category: "Masculino",
    price: 189.90,
    image: "assets/img/products/camisa-masculina.jpg",
    alt: "Camisa social branca de algodão em cabide de madeira"
  },
  {
    id: "jaqueta-jeans-sherpa",
    name: "Jaqueta Jeans Sherpa",
    category: "Masculino",
    price: 359.90,
    image: "assets/img/products/jaqueta-jeans.jpg",
    alt: "Jaqueta jeans com gola de pelos sherpa pendurada"
  },
  {
    id: "tenis-minimalista",
    name: "Tênis Minimalista",
    category: "Calçados",
    price: 429.90,
    image: "assets/img/products/tenis-branco.jpg",
    alt: "Par de tênis branco de couro em fundo escuro"
  },
  {
    id: "bolsa-satchel-couro",
    name: "Bolsa Satchel de Couro",
    category: "Acessórios",
    price: 299.90,
    image: "assets/img/products/bolsa-couro.jpg",
    alt: "Bolsa satchel de couro cinza com fivelas douradas"
  },
  {
    id: "oculos-sol-retro",
    name: "Óculos de Sol Retrô",
    category: "Acessórios",
    price: 219.90,
    image: "assets/img/products/oculos-sol.jpg",
    alt: "Óculos de sol de armação preta em fundo coral"
  }
];

/* Seleção "Escolhas Fashion+" — categorias misturadas (sem agrupamento por
   gênero). Mesma estrutura de dados da lista acima. */
var FASHION_PLUS_ESCOLHAS = [
  {
    id: "sueter-tricot",
    name: "Suéter de Tricô",
    category: "Feminino",
    price: 259.90,
    image: "assets/img/products/sueter-tricot.jpg",
    alt: "Suéter de tricô creme em malha canelada"
  },
  {
    id: "polo-piquet",
    name: "Polo Piquet",
    category: "Masculino",
    price: 169.90,
    image: "assets/img/products/polo-piquet.jpg",
    alt: "Camisa polo azul-marinho em piquet"
  },
  {
    id: "sandalia-salto",
    name: "Sandália de Salto",
    category: "Calçados",
    price: 319.90,
    image: "assets/img/products/sandalia-salto.jpg",
    alt: "Sandália de salto nude com detalhe de laço"
  },
  {
    id: "relogio-minimalista",
    name: "Relógio Minimalista",
    category: "Acessórios",
    price: 389.90,
    image: "assets/img/products/relogio-minimal.jpg",
    alt: "Relógio de pulso branco de design minimalista"
  },
  {
    id: "camisa-linho",
    name: "Camisa de Linho",
    category: "Feminino",
    price: 199.90,
    image: "assets/img/products/camisa-feminina.jpg",
    alt: "Camisa de linho branca com botões de madeira"
  },
  {
    id: "moletom-oversized",
    name: "Moletom Oversized",
    category: "Masculino",
    price: 229.90,
    image: "assets/img/products/moletom-oversized.jpg",
    alt: "Moletom branco oversized com capuz, em cabide"
  },
  {
    id: "bota-worker",
    name: "Bota Worker",
    category: "Calçados",
    price: 459.90,
    image: "assets/img/products/bota-couro.jpg",
    alt: "Par de botas worker de couro caramelo"
  },
  {
    id: "chapeu-palha",
    name: "Chapéu de Palha",
    category: "Acessórios",
    price: 139.90,
    image: "assets/img/products/chapeu-fedora.jpg",
    alt: "Chapéu de palha de aba larga com fita preta"
  }
];
