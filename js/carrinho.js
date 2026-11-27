/* =============================================================================
   Fashion+ — Página do carrinho (completa)
   Lê a sacola (FashionBag), lista os produtos com imagem, cor, tamanho,
   quantidade editável, preço e opções de excluir / mover para favoritos.
   Recalcula subtotal e mantém tudo sincronizado com o painel lateral e o Header
   (via evento do FashionBag). Pagamento é apenas demonstrativo (sem gateway).
   ============================================================================= */
(function () {
  "use strict";

  var layout = document.getElementById("cart-layout");
  if (!layout || !window.FashionBag) return;

  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function colorOf(id) {
    if (typeof FASHION_PLUS_CATALOG === "undefined") return null;
    var p = FASHION_PLUS_CATALOG.filter(function (x) { return x.id === id; })[0];
    return p ? p.color : null;
  }

  var ICON_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>';
  var ICON_HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.5-9.3-9A4.8 4.8 0 0 1 12 6.6 4.8 4.8 0 0 1 21.3 11C19 15.5 12 20 12 20Z"/></svg>';

  var emptyEl = document.getElementById("cart-empty");
  var itemsEl = document.getElementById("cart-items");
  var countEl = document.getElementById("cart-count");
  var subtotalEl = document.getElementById("cart-subtotal");
  var totalEl = document.getElementById("cart-total");

  function itemHTML(it) {
    var color = colorOf(it.id);
    var meta = [];
    if (color) meta.push("Cor: " + esc(color));
    if (it.size) meta.push("Tam: " + esc(it.size));
    var sizeAttr = esc(it.size || "");
    var line = (Number(it.price) || 0) * (Number(it.qty) || 0);
    return '<article class="cart-item" data-id="' + esc(it.id) + '" data-size="' + sizeAttr + '">' +
      '<a class="cart-item__media" href="produto.html?id=' + encodeURIComponent(it.id) + '">' +
        '<img class="cart-item__img" src="' + esc(it.image) + '" alt="' + esc(it.name) + '" width="96" height="120" loading="lazy" />' +
      '</a>' +
      '<div class="cart-item__main">' +
        '<a class="cart-item__name" href="produto.html?id=' + encodeURIComponent(it.id) + '">' + esc(it.name) + '</a>' +
        '<p class="cart-item__meta">' + (meta.length ? meta.join(" · ") : "") + '</p>' +
        '<div class="cart-item__qty" aria-label="Quantidade">' +
          '<button type="button" class="cart-item__qty-btn" data-action="dec" aria-label="Diminuir quantidade">−</button>' +
          '<span class="cart-item__qty-value">' + esc(it.qty) + '</span>' +
          '<button type="button" class="cart-item__qty-btn" data-action="inc" aria-label="Aumentar quantidade">+</button>' +
        '</div>' +
        '<div class="cart-item__actions">' +
          '<button type="button" class="cart-item__action" data-action="fav">' + ICON_HEART + 'Mover para favoritos</button>' +
          '<button type="button" class="cart-item__action cart-item__action--remove" data-action="remove">' + ICON_TRASH + 'Remover</button>' +
        '</div>' +
      '</div>' +
      '<p class="cart-item__price">' + esc(brl.format(line)) + '</p>' +
    '</article>';
  }

  function render() {
    var items = window.FashionBag.read();
    var total = window.FashionBag.count();
    countEl.textContent = total ? (total + (total === 1 ? " item" : " itens")) : "";

    if (!items.length) {
      layout.hidden = true;
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    layout.hidden = false;

    itemsEl.innerHTML = items.map(itemHTML).join("");
    var sub = window.FashionBag.subtotal();
    subtotalEl.textContent = brl.format(sub);
    totalEl.textContent = brl.format(sub);
  }

  // Delegação das ações dos itens.
  itemsEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var row = btn.closest(".cart-item");
    if (!row) return;
    var id = row.getAttribute("data-id");
    var size = row.getAttribute("data-size") || null;
    var action = btn.getAttribute("data-action");
    var current = window.FashionBag.read().filter(function (it) {
      return it.id === id && (it.size || null) === (size || null);
    })[0];
    if (!current) return;

    if (action === "inc") {
      window.FashionBag.setQty(id, size, (Number(current.qty) || 1) + 1);
    } else if (action === "dec") {
      if ((Number(current.qty) || 1) > 1) window.FashionBag.setQty(id, size, current.qty - 1);
    } else if (action === "remove") {
      window.FashionBag.remove(id, size);
    } else if (action === "fav") {
      if (window.FashionFav && !window.FashionFav.has(id)) window.FashionFav.toggle(id);
      window.FashionBag.remove(id, size);
    }
  });

  // Pagamento (demonstrativo — sem gateway real).
  var checkoutBtn = document.getElementById("cart-checkout");
  var checkoutNote = document.getElementById("cart-checkout-note");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (checkoutNote) checkoutNote.hidden = false;
      checkoutBtn.textContent = "Pagamento indisponível no protótipo";
      checkoutBtn.disabled = true;
    });
  }

  // Mantém o carrinho sincronizado com o painel lateral e o Header.
  document.addEventListener(window.FashionBag.EVENT, render);
  window.addEventListener("pageshow", render);
  render();
})();
