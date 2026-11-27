/* =============================================================================
   Fashion+ — Busca de produtos
   Busca sobre o catálogo central existente (sem base paralela). Correspondência
   parcial por palavras, ignorando maiúsculas/minúsculas e acentuação. Procura
   por nome, tipo, categoria e cor. Resultados levam à PDP reutilizável.

   Duas entradas que COMPARTILHAM a mesma lógica e fonte de dados, mas são
   independentes visual e funcionalmente:
     1) Ícone de busca do Header → overlay no topo.
     2) Campo de busca dentro do Menu → resultados dentro do próprio Menu
        (sem encaminhar para a busca da Home/Hero).
   ============================================================================= */
(function () {
  "use strict";

  if (typeof FASHION_PLUS_CATALOG === "undefined") return;

  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  var ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg>';

  // ----------------------- Lógica de busca (compartilhada) -----------------------
  function matches(p, words) {
    var hay = norm([p.name, p.type, p.category, p.color].join(" "));
    return words.every(function (w) { return hay.indexOf(w) !== -1; });
  }
  // Retorna null quando não há consulta; senão, a lista de produtos do catálogo.
  function queryCatalog(text) {
    var words = norm(text).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    return FASHION_PLUS_CATALOG.filter(function (p) { return matches(p, words); });
  }
  function resultItemHTML(p) {
    return '<li class="search-result">' +
      '<a class="search-result__link" href="produto.html?id=' + encodeURIComponent(p.id) + '">' +
        '<img class="search-result__img" src="' + esc(p.image) + '" alt="' + esc(p.alt || p.name) + '" width="56" height="70" loading="lazy" />' +
        '<span class="search-result__info">' +
          '<span class="search-result__name">' + esc(p.name) + '</span>' +
          '<span class="search-result__meta">' + esc(p.type) + ' · ' + esc(p.color) + '</span>' +
        '</span>' +
        '<span class="search-result__price">' + esc(brl.format(p.price)) + '</span>' +
      '</a>' +
    '</li>';
  }
  // HTML de resultados (hint / vazio / lista). `hint` controla o texto inicial.
  function resultsHTML(text, hint) {
    var list = queryCatalog(text);
    if (list === null) {
      return hint ? '<p class="search-hint">' + hint + '</p>' : '';
    }
    if (!list.length) {
      return '<p class="search-empty">Nenhum produto encontrado para <strong>&ldquo;' + esc(text.trim()) + '&rdquo;</strong>.<br>Tente outro nome, tipo ou cor.</p>';
    }
    return '<p class="search-results__count">' + list.length + (list.length === 1 ? " produto encontrado" : " produtos encontrados") + '</p>' +
      '<ul class="search-list">' + list.map(resultItemHTML).join("") + '</ul>';
  }

  // ----------------------------- 1) Overlay do Header -----------------------------
  var overlay, input, resultsEl, clearBtn;
  function buildOverlay() {
    overlay = document.createElement("div");
    overlay.className = "search-overlay";
    overlay.id = "search-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="search-overlay__scrim" data-search-dismiss></div>' +
      '<div class="search-overlay__panel" role="dialog" aria-modal="true" aria-label="Buscar produtos">' +
        '<div class="search-bar">' +
          '<span class="search-bar__icon">' + ICON_SEARCH + '</span>' +
          '<input type="search" class="search-bar__input" id="search-input" placeholder="Buscar por nome, tipo ou cor" aria-label="Buscar produtos" autocomplete="off" />' +
          '<button type="button" class="search-bar__clear" id="search-clear" aria-label="Limpar busca" hidden>' + ICON_CLOSE + '</button>' +
          '<button type="button" class="search-bar__close" data-search-dismiss>Fechar</button>' +
        '</div>' +
        '<div class="search-results" id="search-results" aria-live="polite"></div>' +
      '</div>';
    document.body.appendChild(overlay);
    input = overlay.querySelector("#search-input");
    resultsEl = overlay.querySelector("#search-results");
    clearBtn = overlay.querySelector("#search-clear");
    overlay.querySelectorAll("[data-search-dismiss]").forEach(function (el) { el.addEventListener("click", closeOverlay); });
    input.addEventListener("input", function () { clearBtn.hidden = !input.value; runOverlay(); });
    clearBtn.addEventListener("click", function () { input.value = ""; clearBtn.hidden = true; runOverlay(); input.focus(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && overlay.classList.contains("is-open")) closeOverlay(); });
  }
  function runOverlay() {
    resultsEl.innerHTML = resultsHTML(input.value, "Digite para buscar produtos por nome, tipo, categoria ou cor.");
  }
  function openOverlay() {
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    runOverlay();
    setTimeout(function () { input.focus(); }, 60);
  }
  function closeOverlay() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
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

  // ----------------------- 2) Busca dentro do Menu lateral -----------------------
  function wireMenuSearch(searchEl) {
    var mInput = searchEl.querySelector(".menu-search__input");
    if (!mInput) return;
    var panel = searchEl.closest(".menu-drawer__panel");
    var nav = panel ? panel.querySelector(".menu-nav") : null;
    var sub = panel ? panel.querySelector(".menu-sub") : null;

    var clear = document.createElement("button");
    clear.type = "button";
    clear.className = "menu-search__clear";
    clear.setAttribute("aria-label", "Limpar busca");
    clear.hidden = true;
    clear.innerHTML = ICON_CLOSE;
    searchEl.appendChild(clear);

    var results = document.createElement("div");
    results.className = "menu-results";
    results.hidden = true;
    searchEl.insertAdjacentElement("afterend", results);

    function update() {
      var q = mInput.value;
      var active = norm(q).trim().length > 0;
      clear.hidden = !active;
      if (active) {
        results.innerHTML = resultsHTML(q, "");
        results.hidden = false;
        if (nav) nav.style.display = "none";
        if (sub) sub.style.display = "none";
      } else {
        results.hidden = true;
        results.innerHTML = "";
        if (nav) nav.style.display = "";
        if (sub) sub.style.display = "";
      }
    }
    mInput.addEventListener("input", update);
    clear.addEventListener("click", function () { mInput.value = ""; update(); mInput.focus(); });
  }

  function init() {
    buildOverlay();
    // 1) Ícone de busca do Header.
    document.querySelectorAll('.icon-btn[aria-label="Buscar"]').forEach(function (b) {
      b.addEventListener("click", function () { closeSideMenu(); openOverlay(); });
    });
    // 2) Campo de busca de cada menu lateral (resultados no próprio Menu).
    document.querySelectorAll(".menu-search").forEach(wireMenuSearch);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
