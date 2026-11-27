/* =============================================================================
   Fashion+ — Conteúdo das páginas institucionais e de ajuda (demonstrativo)
   Fonte de dados única para a página reutilizável pagina.html (?p=<slug>).
   Conteúdo fictício, porém plausível, de um protótipo de e-commerce de moda.
   Tipos de bloco: text | list | faq | contact | note.
   ============================================================================= */
var FASHION_PLUS_PAGINAS = {
  "sobre-nos": {
    eyebrow: "Institucional",
    title: "Sobre nós",
    lead: "A Fashion+ nasceu para vestir o seu dia a dia com estilo, conforto e atitude — moda versátil para quem vive em movimento.",
    blocks: [
      { type: "text", heading: "Nossa proposta", body: [
        "Acreditamos que estilo não precisa ser complicado. A Fashion+ reúne peças contemporâneas, versáteis e fáceis de combinar, pensadas para acompanhar a sua rotina, do trabalho ao fim de semana.",
        "Cada coleção é construída em torno de uma ideia simples: roupas bonitas, confortáveis e atemporais, que valorizam quem as veste sem seguir modismos passageiros."
      ] },
      { type: "text", heading: "Como trabalhamos", body: [
        "Fazemos uma curadoria enxuta e cuidadosa, priorizando caimento, qualidade percebida e combinações que rendem vários looks. Menos excesso, mais intenção."
      ] },
      { type: "note", body: "Este é um protótipo demonstrativo do e-commerce Fashion+. Marca, histórias e dados são fictícios e servem apenas para apresentar a experiência." }
    ]
  },

  "contato": {
    eyebrow: "Institucional",
    title: "Contato",
    lead: "Fale com a gente. Estamos por aqui para ajudar no que você precisar.",
    blocks: [
      { type: "contact", heading: "Canais de atendimento", items: [
        { label: "E-mail", value: "contato@fashionplus.demo" },
        { label: "Telefone", value: "0800 000 0000" },
        { label: "WhatsApp", value: "(00) 00000-0000" },
        { label: "Horário", value: "Segunda a sexta, das 9h às 18h" }
      ] },
      { type: "text", heading: "Redes sociais", body: [
        "Acompanhe novidades e inspirações em @fashionplus no Instagram, Facebook e TikTok."
      ] },
      { type: "note", body: "Canais demonstrativos: este protótipo não possui atendimento real nem integrações externas." }
    ]
  },

  "privacidade": {
    eyebrow: "Institucional",
    title: "Política de privacidade",
    lead: "Como tratamos as informações dentro deste protótipo.",
    blocks: [
      { type: "note", body: "Conteúdo demonstrativo. Este texto faz parte de um protótipo e não constitui uma política de privacidade jurídica definitiva." },
      { type: "text", heading: "Informações que seriam coletadas", body: [
        "Em uma operação real, poderíamos coletar dados fornecidos por você (como nome e contato) e dados de navegação, com o objetivo de melhorar a experiência de compra."
      ] },
      { type: "text", heading: "Como as informações seriam usadas", body: [
        "Para processar pedidos, personalizar recomendações, dar suporte e aprimorar o site. Nunca venderíamos seus dados a terceiros."
      ] },
      { type: "text", heading: "Armazenamento local neste protótipo", body: [
        "Para que a sacola e os favoritos funcionem durante a navegação, utilizamos o armazenamento local do seu navegador (localStorage). Esses dados ficam apenas no seu dispositivo e podem ser apagados por você a qualquer momento."
      ] },
      { type: "text", heading: "Seus direitos", body: [
        "Em um cenário real, você poderia solicitar acesso, correção ou exclusão dos seus dados pelos nossos canais de atendimento."
      ] }
    ]
  },

  "trocas": {
    eyebrow: "Institucional",
    title: "Trocas e devoluções",
    lead: "Uma política demonstrativa, pensada para ser simples e transparente.",
    blocks: [
      { type: "list", heading: "Condições", items: [
        "Prazo de até 30 dias corridos após o recebimento para solicitar troca ou devolução.",
        "Peça sem sinais de uso, com etiquetas e em sua embalagem original.",
        "A primeira troca por tamanho ou cor seria sem custo de frete."
      ] },
      { type: "list", heading: "Como solicitar", ordered: true, items: [
        "Acesse os canais de atendimento informando o número do pedido.",
        "Escolha entre troca (por outro tamanho/cor) ou devolução com reembolso.",
        "Receba as instruções e a etiqueta de postagem.",
        "Despache a peça e acompanhe o status pelo e-mail informado."
      ] },
      { type: "text", heading: "Reembolsos", body: [
        "Após a conferência da peça, o reembolso seria processado pelo mesmo meio de pagamento utilizado na compra."
      ] },
      { type: "note", body: "Política demonstrativa de protótipo. Não há operação logística ou financeira real associada a estas etapas." }
    ]
  },

  "duvidas": {
    eyebrow: "Ajuda",
    title: "Dúvidas frequentes",
    lead: "Respostas rápidas para aproveitar melhor a experiência Fashion+.",
    blocks: [
      { type: "faq", items: [
        { q: "Como navego pelos produtos?", a: "Use o menu para ir à categoria Feminino ou explore as vitrines Novidades e Escolhas Fashion+ na página inicial. Clique em qualquer produto para ver seus detalhes." },
        { q: "Como funciona a busca?", a: "Toque na lupa do topo (ou use o campo de busca dentro do menu) e digite por nome, tipo ou cor. Os resultados abrem direto na página do produto." },
        { q: "Como escolho o tamanho?", a: "Na página do produto, selecione um dos tamanhos disponíveis. É possível consultar o guia de tamanhos antes de adicionar à sacola." },
        { q: "Como adiciono à sacola?", a: "Na página do produto, escolha o tamanho e a quantidade e toque em “Adicionar à sacola”. O ícone da sacola no topo mostra os itens e o subtotal." },
        { q: "Como salvo meus favoritos?", a: "Toque no coração do card do produto. Seus favoritos ficam salvos no navegador e podem ser vistos pelo ícone de coração no topo." },
        { q: "Consigo finalizar a compra?", a: "Este é um protótipo demonstrativo: você pode montar a sacola e abrir o carrinho, mas não há processamento de pagamento real." }
      ] }
    ]
  },

  "entrega": {
    eyebrow: "Ajuda",
    title: "Entrega",
    lead: "Modalidades, prazos e frete — informações demonstrativas.",
    blocks: [
      { type: "list", heading: "Modalidades", items: [
        "Entrega padrão: prazo estimado de 5 a 10 dias úteis.",
        "Entrega expressa: prazo estimado de 2 a 4 dias úteis.",
        "Retirada em pontos parceiros: sujeita a disponibilidade na região."
      ] },
      { type: "list", heading: "Frete", items: [
        "Frete grátis demonstrativo em compras acima de um valor mínimo.",
        "O valor e o prazo seriam calculados pelo CEP no checkout.",
        "Após o envio, você acompanharia o pedido pelo código de rastreio."
      ] },
      { type: "note", body: "Prazos e condições demonstrativos. Este protótipo não realiza envios nem cálculos reais de frete." }
    ]
  },

  "pagamento": {
    eyebrow: "Ajuda",
    title: "Formas de pagamento",
    lead: "As formas de pagamento que uma loja Fashion+ poderia oferecer.",
    blocks: [
      { type: "list", heading: "Formas aceitas (demonstrativo)", items: [
        "Cartão de crédito (parcelamento em até 10x, conforme o valor).",
        "Pix com confirmação imediata.",
        "Boleto bancário.",
        "Carteiras digitais."
      ] },
      { type: "text", heading: "Segurança", body: [
        "Em uma operação real, os pagamentos seriam processados por um provedor certificado, com criptografia dos dados sensíveis."
      ] },
      { type: "note", body: "Importante: este é um protótipo demonstrativo. Nenhum pagamento é processado e nenhum dado financeiro é coletado." }
    ]
  },

  "atendimento": {
    eyebrow: "Ajuda",
    title: "Atendimento",
    lead: "Precisa de ajuda? Veja como falar com a Fashion+.",
    blocks: [
      { type: "list", heading: "Como podemos ajudar", items: [
        "Dúvidas sobre produtos, tamanhos e disponibilidade.",
        "Acompanhamento de pedidos e entregas.",
        "Trocas, devoluções e reembolsos.",
        "Sugestões e elogios."
      ] },
      { type: "contact", heading: "Canais", items: [
        { label: "E-mail", value: "atendimento@fashionplus.demo" },
        { label: "Telefone", value: "0800 000 0000" },
        { label: "Horário", value: "Segunda a sexta, das 9h às 18h" }
      ] },
      { type: "note", body: "Canais demonstrativos de protótipo, sem sistemas de atendimento externos." }
    ]
  }
};
