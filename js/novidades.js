/* =============================================================================
   Fashion+ — Render das vitrines da homepage (Sprint 1)
   Monta os cards (imagem + categoria + nome + preço) a partir dos catálogos demo
   definidos em js/products.js, para as seções "Novidades" e "Escolhas Fashion+".
   Apenas apresentação: sem carrinho, filtros ou rotas. Cada card recebe
   data-product-id, deixando-o preparado para uma futura navegação individual.
   ============================================================================= */
(function () {
  "use strict";

  var brl = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  // Escapa texto para inserção segura no HTML dos cards.
  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Resolve o identificador da PDP (catálogo central) para um produto feminino
  // da vitrine, casando pelo nome. Apenas produtos femininos presentes no
  // catálogo recebem link; os demais permanecem como cards simples (sem PDP).
  var catalogIdByName = {};
  if (typeof FASHION_PLUS_CATALOG !== "undefined") {
    FASHION_PLUS_CATALOG.forEach(function (p) {
      if (p.category === "Feminino") {
        catalogIdByName[p.name] = p.id;
      }
    });
  }
  function pdpId(p) {
    if (p && p.category === "Feminino" && catalogIdByName[p.name]) {
      return catalogIdByName[p.name];
    }
    return null;
  }

  function cardHTML(p, linkable) {
    // Só produtos femininos presentes no catálogo têm PDP e favorito (id correto).
    var id = linkable ? pdpId(p) : null;
    var heart = id
      ? '<button type="button" class="product-card__fav" data-fav-id="' + esc(id) + '" data-fav-name="' + esc(p.name) + '" aria-pressed="false" aria-label="Adicionar ' + esc(p.name) + ' aos favoritos">' +
          '<svg class="product-card__fav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-9.3-9A4.8 4.8 0 0 1 12 6.6 4.8 4.8 0 0 1 21.3 11C19 15.5 12 20 12 20Z"/></svg>' +
        '</button>'
      : '';
    var media =
      '<div class="product-card__media">' +
        '<img class="product-card__img" src="' + esc(p.image) + '"' +
        ' alt="' + esc(p.alt || p.name) + '" loading="lazy" width="800" height="1000" />' +
        '<span class="product-card__tag">' + esc(p.category) + '</span>' +
        heart +
      '</div>' +
      '<div class="product-card__body">' +
        '<h3 class="product-card__name">' + esc(p.name) + '</h3>' +
        '<p class="product-card__price">' + esc(brl.format(p.price)) + '</p>' +
      '</div>';
    var inner = id
      ? '<a class="product-card__link" href="produto.html?id=' + encodeURIComponent(id) +
          '" aria-label="' + esc(p.name) + '">' + media + '</a>'
      : media;
    return '<li class="product-card" data-product-id="' + esc(p.id || "") + '">' + inner + '</li>';
  }

  // Preenche uma grade (pelo id) com os produtos da lista informada.
  // linkable: quando true, cards femininos com correspondência no catálogo
  // viram link para a PDP (mesma experiência da grade Feminino).
  function renderGrid(gridId, list, linkable) {
    var grid = document.getElementById(gridId);
    if (!grid || !Array.isArray(list)) {
      return;
    }
    grid.innerHTML = list.map(function (p) { return cardHTML(p, linkable); }).join("");
  }

  // Novidades: integra os produtos femininos à PDP reutilizável.
  renderGrid(
    "product-grid",
    typeof FASHION_PLUS_PRODUCTS !== "undefined" ? FASHION_PLUS_PRODUCTS : [],
    true
  );
  // Escolhas Fashion+: mesma regra da vitrine Novidades — produtos femininos
  // com correspondência no catálogo viram link para a PDP reutilizável.
  renderGrid(
    "escolhas-grid",
    typeof FASHION_PLUS_ESCOLHAS !== "undefined" ? FASHION_PLUS_ESCOLHAS : [],
    true
  );

  // Sincroniza o estado dos corações (favoritos) após montar as vitrines.
  if (window.FashionFav) window.FashionFav.syncHearts();
})();
