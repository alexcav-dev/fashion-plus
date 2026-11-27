/* Seleções contextuais das campanhas Fashion+, referenciadas por IDs do catálogo. */
(function () {
  "use strict";

  var CAMPAIGNS = {
    C1: {
      selections: {
        "cliente-a": {
          title: "Complementos para você",
          description: "Peças selecionadas para completar sua primeira compra.",
          productIds: ["fem-jaqueta-utility", "cal-tenis-minimalista", "aces-bolsa-cross"]
        }
      }
    },
    C2: {
      selections: {
        "cliente-a": {
          title: "Sua curadoria Fashion+",
          description: "Peças versáteis, neutras e casuais escolhidas para você.",
          productIds: ["fem-tricot-texturizado", "fem-camisa-linho", "fem-calca-jeans"]
        }
      }
    },
    C3: {
      selections: {
        "cliente-a": {
          title: "Novidades da linha esportiva",
          description: "Novidades selecionadas para acompanhar seu interesse por esporte.",
          productIds: ["fem-top-performance", "fem-legging-move", "cal-tenis-treino"],
          noveltyOnly: true,
          interestTypes: ["Top", "Legging", "Tênis"]
        }
      }
    }
  };

  function getProduct(id) {
    if (typeof FASHION_PLUS_CATALOG === "undefined") return null;
    return FASHION_PLUS_CATALOG.filter(function (product) { return product.id === id; })[0] || null;
  }

  function resolve(campaignId, selectionKey) {
    var campaign = CAMPAIGNS[campaignId];
    var selection = campaign && campaign.selections[selectionKey];
    if (!selection || !Array.isArray(selection.productIds) || !selection.productIds.length) return null;

    var products = selection.productIds.map(getProduct);
    if (products.some(function (product) { return !product; })) return null;
    if (selection.noveltyOnly && products.some(function (product) {
      return product.novidade !== true || selection.interestTypes.indexOf(product.type) === -1;
    })) return null;

    return {
      campaignId: campaignId,
      selectionKey: selectionKey,
      title: selection.title,
      description: selection.description,
      products: products
    };
  }

  function selectionUrl(campaignId, selectionKey) {
    var query = new URLSearchParams();
    query.set("campaign", campaignId);
    query.set("selection", selectionKey);
    return "campanha.html?" + query.toString();
  }

  function productUrl(productId, campaignId, selectionKey) {
    var query = new URLSearchParams();
    query.set("id", productId);
    query.set("campaign", campaignId);
    query.set("selection", selectionKey);
    return "produto.html?" + query.toString();
  }

  function containsProduct(campaignId, selectionKey, productId) {
    var context = resolve(campaignId, selectionKey);
    return !!context && context.products.some(function (product) { return product.id === productId; });
  }

  window.FashionPlusCampaigns = {
    resolve: resolve,
    selectionUrl: selectionUrl,
    productUrl: productUrl,
    containsProduct: containsProduct
  };

  var grid = document.getElementById("campaign-grid");
  if (!grid) return;

  function esc(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function cardHTML(product, context) {
    var sizeLabel = product.category === "Calçados" ? "Nº" : "Tam";
    var sizes = Array.isArray(product.sizes) && product.sizes.length
      ? '<p class="product-card__meta">' + sizeLabel + ": " + product.sizes.map(esc).join(" · ") + "</p>"
      : "";
    return '<li class="product-card" data-product-id="' + esc(product.id) + '">' +
      '<a class="product-card__link" href="' + esc(productUrl(product.id, context.campaignId, context.selectionKey)) + '" aria-label="' + esc(product.name) + '">' +
        '<div class="product-card__media">' +
          '<img class="product-card__img" src="' + esc(product.image) + '" alt="' + esc(product.alt || product.name) + '" loading="lazy" width="800" height="1000" />' +
          '<span class="product-card__tag">' + esc(product.type) + '</span>' +
          (product.novidade ? '<span class="product-card__flag">Novidade</span>' : "") +
          '<button type="button" class="product-card__fav" data-fav-id="' + esc(product.id) + '" data-fav-name="' + esc(product.name) + '" aria-pressed="false" aria-label="Adicionar ' + esc(product.name) + ' aos favoritos">' +
            '<svg class="product-card__fav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-9.3-9A4.8 4.8 0 0 1 12 6.6 4.8 4.8 0 0 1 21.3 11C19 15.5 12 20 12 20Z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<h2 class="product-card__name">' + esc(product.name) + '</h2>' +
          '<p class="product-card__price">' + esc(new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.price)) + '</p>' +
          sizes +
        '</div>' +
      '</a>' +
    '</li>';
  }

  var params = new URLSearchParams(window.location.search);
  var context = resolve(params.get("campaign"), params.get("selection"));
  var content = document.getElementById("campaign-content");
  var error = document.getElementById("campaign-error");

  if (!context) {
    if (error) error.hidden = false;
    return;
  }

  document.title = context.title + " — Fashion+";
  document.getElementById("campaign-title").textContent = context.title;
  document.getElementById("campaign-description").textContent = context.description;
  grid.innerHTML = context.products.map(function (product) { return cardHTML(product, context); }).join("");
  content.hidden = false;
  if (window.FashionFav) window.FashionFav.syncHearts();
})();
