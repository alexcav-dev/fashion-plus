/* Render das vitrines da homepage usando o catálogo central. */
(function () {
  "use strict";

  var brl = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  var catalog = typeof FASHION_PLUS_CATALOG !== "undefined" ? FASHION_PLUS_CATALOG : [];
  var catalogById = {};
  catalog.forEach(function (p) { catalogById[p.id] = p; });

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Distribui produtos marcados como novidade em rodízio entre categorias.
  function selectBalancedNovelties(products, limit) {
    var categories = [];
    var byCategory = {};
    products.forEach(function (p) {
      if (p.novidade !== true) return;
      if (!byCategory[p.category]) {
        byCategory[p.category] = [];
        categories.push(p.category);
      }
      byCategory[p.category].push(p);
    });

    var selected = [];
    var position = 0;
    var added = true;
    while (selected.length < limit && added) {
      added = false;
      categories.forEach(function (category) {
        var product = byCategory[category][position];
        if (product && selected.length < limit) {
          selected.push(product);
          added = true;
        }
      });
      position++;
    }
    return selected;
  }

  function cardHTML(p) {
    var id = p.id;
    var heart =
      '<button type="button" class="product-card__fav" data-fav-id="' + esc(id) + '" data-fav-name="' + esc(p.name) + '" aria-pressed="false" aria-label="Adicionar ' + esc(p.name) + ' aos favoritos">' +
        '<svg class="product-card__fav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-9.3-9A4.8 4.8 0 0 1 12 6.6 4.8 4.8 0 0 1 21.3 11C19 15.5 12 20 12 20Z"/></svg>' +
      '</button>';
    var media =
      '<div class="product-card__media">' +
        '<img class="product-card__img" src="' + esc(p.image) + '" alt="' + esc(p.alt || p.name) + '" loading="lazy" width="800" height="1000" />' +
        '<span class="product-card__tag">' + esc(p.category) + '</span>' +
        (p.novidade ? '<span class="product-card__flag">Novidade</span>' : "") +
        heart +
      '</div>' +
      '<div class="product-card__body">' +
        '<h3 class="product-card__name">' + esc(p.name) + '</h3>' +
        '<p class="product-card__price">' + esc(brl.format(p.price)) + '</p>' +
      '</div>';

    return '<li class="product-card" data-product-id="' + esc(id) + '">' +
      '<a class="product-card__link" href="produto.html?id=' + encodeURIComponent(id) + '" aria-label="' + esc(p.name) + '">' + media + '</a>' +
      '</li>';
  }

  function renderGrid(gridId, products) {
    var grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = products.map(cardHTML).join("");
  }

  renderGrid("product-grid", selectBalancedNovelties(catalog, 12));
  renderGrid("escolhas-grid", (typeof FASHION_PLUS_ESCOLHAS !== "undefined" ? FASHION_PLUS_ESCOLHAS : [])
    .map(function (id) { return catalogById[id]; })
    .filter(Boolean)
    .slice(0, 12));

  if (window.FashionFav) window.FashionFav.syncHearts();
})();
