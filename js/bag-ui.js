/* =============================================================================
   Fashion+ — Painel resumido da Sacola (drawer lateral)
   Abre ao clicar no ícone de sacola do Header. Mostra uma prévia da sacola
   (itens, tamanho, quantidade, preço, remover, subtotal) e encaminha para o
   carrinho completo (carrinho.html). Consome o módulo de dados FashionBag e o
   catálogo central (para cor). Não é checkout. Reaproveita o padrão de drawer.
   ============================================================================= */
(function () {
  "use strict";

  if (!window.FashionBag) return;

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

  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg>';
  var ICON_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>';

  var drawer;
  function build() {
    drawer = document.createElement("div");
    drawer.className = "bag-drawer";
    drawer.id = "bag-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML =
      '<div class="bag-drawer__scrim" data-bag-dismiss></div>' +
      '<aside class="bag-drawer__panel" role="dialog" aria-modal="true" aria-label="Sacola">' +
        '<div class="bag-drawer__head">' +
          '<h2 class="bag-drawer__title">Sacola <span class="bag-drawer__count" id="bag-drawer-count"></span></h2>' +
          '<button type="button" class="bag-close" aria-label="Fechar sacola" data-bag-dismiss>' + ICON_CLOSE + '</button>' +
        '</div>' +
        '<div class="bag-drawer__body" id="bag-drawer-body"></div>' +
        '<div class="bag-drawer__foot" id="bag-drawer-foot"></div>' +
      '</aside>';
    document.body.appendChild(drawer);
    drawer.querySelectorAll("[data-bag-dismiss]").forEach(function (el) {
      el.addEventListener("click", close);
    });
    // Remoção de item (delegação no painel).
    drawer.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-bag-remove]");
      if (rm) {
        window.FashionBag.remove(rm.getAttribute("data-bag-remove"), rm.getAttribute("data-bag-size") || null);
      }
    });
  }

  function render() {
    var items = window.FashionBag.read();
    var total = window.FashionBag.count();
    var countEl = document.getElementById("bag-drawer-count");
    var body = document.getElementById("bag-drawer-body");
    var foot = document.getElementById("bag-drawer-foot");
    if (!body) return;

    countEl.textContent = total ? "(" + total + ")" : "";

    if (!items.length) {
      body.innerHTML =
        '<div class="bag-empty">' +
          '<p class="bag-empty__title">Sua sacola está vazia.</p>' +
          '<p class="bag-empty__text">Explore o catálogo e adicione suas peças favoritas.</p>' +
          '<a class="btn-solid bag-empty__cta" href="feminino.html">Ver produtos</a>' +
        '</div>';
      foot.hidden = true;
      return;
    }
    foot.hidden = false;

    body.innerHTML = '<ul class="bag-list">' + items.map(function (it) {
      var color = colorOf(it.id);
      var meta = [];
      if (color) meta.push(esc(color));
      if (it.size) meta.push("Tam " + esc(it.size));
      meta.push(esc(it.qty) + "× ");
      return '<li class="bag-item">' +
        '<a class="bag-item__media" href="produto.html?id=' + encodeURIComponent(it.id) + '">' +
          '<img class="bag-item__img" src="' + esc(it.image) + '" alt="' + esc(it.name) + '" width="64" height="80" loading="lazy" />' +
        '</a>' +
        '<div class="bag-item__info">' +
          '<a class="bag-item__name" href="produto.html?id=' + encodeURIComponent(it.id) + '">' + esc(it.name) + '</a>' +
          '<p class="bag-item__meta">' + meta.join(" · ") + '</p>' +
          '<p class="bag-item__price">' + esc(brl.format((Number(it.price) || 0) * (Number(it.qty) || 0))) + '</p>' +
        '</div>' +
        '<button type="button" class="bag-item__remove" data-bag-remove="' + esc(it.id) + '" data-bag-size="' + esc(it.size || "") + '" aria-label="Remover ' + esc(it.name) + ' da sacola">' + ICON_TRASH + '</button>' +
      '</li>';
    }).join("") + '</ul>';

    foot.innerHTML =
      '<div class="bag-subtotal"><span>Subtotal</span><strong>' + esc(brl.format(window.FashionBag.subtotal())) + '</strong></div>' +
      '<p class="bag-note">Frete e impostos calculados no carrinho (demonstrativo).</p>' +
      '<a class="btn-solid bag-cta" href="carrinho.html">Ir para o carrinho</a>';
  }

  var lastFocused = null;
  function open() {
    render();
    lastFocused = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    var c = drawer.querySelector(".bag-close");
    if (c) c.focus();
  }
  function close() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  function closeSideMenu() {
    var ov = document.getElementById("menu-overlay");
    if (ov && ov.classList.contains("is-open")) {
      ov.classList.remove("is-open");
      ov.setAttribute("aria-hidden", "true");
      var mb = document.getElementById("menu-btn");
      if (mb) mb.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }
  }

  function init() {
    build();
    document.querySelectorAll(".icon-btn--bag").forEach(function (b) {
      b.addEventListener("click", function () { closeSideMenu(); open(); });
    });
    document.querySelectorAll('.menu-foot__item[aria-label="Sacola"]').forEach(function (b) {
      b.addEventListener("click", function () { closeSideMenu(); open(); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });
    document.addEventListener(window.FashionBag.EVENT, function () {
      if (drawer.classList.contains("is-open")) render();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
