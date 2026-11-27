/* =============================================================================
   Fashion+ — Favoritos
   Sistema de favoritos persistente (localStorage), integrado ao catálogo central
   e à PDP reutilizável. Guarda apenas os identificadores dos produtos (sem
   duplicar dados). Fornece:
     - botões de coração nos cards (estado sincronizado);
     - painel lateral de favoritos aberto pelo ícone de coração do Header.
   Sem backend, sem autenticação. Reaproveita o padrão visual de drawer do site.
   ============================================================================= */
window.FashionFav = (function () {
  "use strict";

  var KEY = "fashionplus_favorites_v1";
  var EVT = "fashionplus:favorites-changed";
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function read() {
    try { var r = localStorage.getItem(KEY); var a = r ? JSON.parse(r) : []; return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage indisponível */ }
    document.dispatchEvent(new CustomEvent(EVT));
  }
  function has(id) { return read().indexOf(id) !== -1; }
  function count() { return read().length; }
  function toggle(id) {
    var l = read(); var i = l.indexOf(id);
    if (i === -1) { l.push(id); } else { l.splice(i, 1); }
    write(l); return i === -1;
  }
  function remove(id) {
    var l = read(); var i = l.indexOf(id);
    if (i !== -1) { l.splice(i, 1); write(l); }
  }
  function product(id) {
    if (typeof FASHION_PLUS_CATALOG === "undefined") return null;
    return FASHION_PLUS_CATALOG.filter(function (p) { return p.id === id; })[0] || null;
  }

  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg>';
  var ICON_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>';

  // -------------------- Painel lateral (drawer) --------------------
  var drawer;
  function buildDrawer() {
    drawer = document.createElement("div");
    drawer.className = "fav-drawer";
    drawer.id = "fav-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML =
      '<div class="fav-drawer__scrim" data-fav-dismiss></div>' +
      '<aside class="fav-drawer__panel" role="dialog" aria-modal="true" aria-label="Favoritos">' +
        '<div class="fav-drawer__head">' +
          '<h2 class="fav-drawer__title">Favoritos</h2>' +
          '<button type="button" class="fav-close" aria-label="Fechar favoritos" data-fav-dismiss>' + ICON_CLOSE + '</button>' +
        '</div>' +
        '<div class="fav-drawer__body" id="fav-drawer-body"></div>' +
      '</aside>';
    document.body.appendChild(drawer);
    drawer.querySelectorAll("[data-fav-dismiss]").forEach(function (el) {
      el.addEventListener("click", close);
    });
  }
  function renderDrawer() {
    var body = document.getElementById("fav-drawer-body");
    if (!body) return;
    var items = read().map(product).filter(Boolean);
    if (!items.length) {
      body.innerHTML =
        '<div class="fav-empty">' +
          '<p class="fav-empty__title">Sua lista de favoritos está vazia.</p>' +
          '<p class="fav-empty__text">Toque no coração dos produtos para salvá-los aqui.</p>' +
        '</div>';
      return;
    }
    body.innerHTML =
      '<p class="fav-count">' + items.length + (items.length === 1 ? " item salvo" : " itens salvos") + '</p>' +
      '<ul class="fav-list">' + items.map(function (p) {
        return '<li class="fav-item" data-id="' + esc(p.id) + '">' +
          '<a class="fav-item__link" href="produto.html?id=' + encodeURIComponent(p.id) + '">' +
            '<img class="fav-item__img" src="' + esc(p.image) + '" alt="' + esc(p.alt || p.name) + '" width="72" height="90" loading="lazy" />' +
            '<span class="fav-item__info">' +
              '<span class="fav-item__name">' + esc(p.name) + '</span>' +
              '<span class="fav-item__price">' + esc(brl.format(p.price)) + '</span>' +
            '</span>' +
          '</a>' +
          '<button type="button" class="fav-item__remove" data-remove="' + esc(p.id) + '" aria-label="Remover ' + esc(p.name) + ' dos favoritos">' + ICON_TRASH + '</button>' +
        '</li>';
      }).join("") + '</ul>';
  }
  var lastFocused = null;
  function open() {
    renderDrawer();
    lastFocused = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    var c = drawer.querySelector(".fav-close");
    if (c) c.focus();
  }
  function close() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  // Fecha o menu lateral (esquerdo), se estiver aberto, antes de abrir favoritos.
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

  // -------------------- Corações dos cards --------------------
  function syncHearts() {
    document.querySelectorAll(".product-card__fav[data-fav-id]").forEach(function (btn) {
      var id = btn.getAttribute("data-fav-id");
      var on = has(id);
      var name = btn.getAttribute("data-fav-name") || "produto";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", (on ? "Remover " : "Adicionar ") + name + (on ? " dos favoritos" : " aos favoritos"));
    });
  }

  function init() {
    buildDrawer();

    // Ícone de coração do Header (em todas as páginas que o possuem).
    document.querySelectorAll('.icon-btn[aria-label="Favoritos"]').forEach(function (b) {
      b.addEventListener("click", function () { closeSideMenu(); open(); });
    });
    // Acesso "Favoritos" dentro do menu lateral.
    document.querySelectorAll('.menu-foot__item[aria-label="Favoritos"]').forEach(function (b) {
      b.addEventListener("click", function () { closeSideMenu(); open(); });
    });

    // Clique no coração de um card: alterna favorito SEM navegar para a PDP.
    document.addEventListener("click", function (e) {
      var heart = e.target.closest(".product-card__fav");
      if (heart) {
        e.preventDefault();
        e.stopPropagation();
        toggle(heart.getAttribute("data-fav-id"));
        return;
      }
      // Remoção dentro do painel de favoritos.
      var rm = e.target.closest("[data-remove]");
      if (rm) {
        e.preventDefault();
        remove(rm.getAttribute("data-remove"));
      }
    });

    // Esc fecha o painel.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });

    // Reage a qualquer mudança nos favoritos (inclusive outra aba).
    document.addEventListener(EVT, function () {
      syncHearts();
      if (drawer.classList.contains("is-open")) renderDrawer();
    });
    window.addEventListener("storage", function (e) {
      if (e.key === KEY) {
        syncHearts();
        if (drawer.classList.contains("is-open")) renderDrawer();
      }
    });

    syncHearts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return {
    read: read, has: has, toggle: toggle, remove: remove, count: count,
    open: function () { open(); }, syncHearts: syncHearts, STORAGE_KEY: KEY, EVENT: EVT
  };
})();
