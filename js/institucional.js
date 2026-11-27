/* =============================================================================
   Fashion+ — Renderização das páginas institucionais e de ajuda
   Página única e reutilizável: lê ?p=<slug> da URL e monta o conteúdo a partir
   de js/paginas.js. Reaproveita Header, Menu e Footer existentes. Sem rotas
   novas por página, sem conteúdo duplicado.
   ============================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("page");
  if (!root || typeof FASHION_PLUS_PAGINAS === "undefined") return;

  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var slug = new URLSearchParams(window.location.search).get("p");
  var data = slug ? FASHION_PLUS_PAGINAS[slug] : null;

  var article = document.getElementById("page-article");
  var notfound = document.getElementById("page-notfound");

  if (!data) {
    if (article) article.hidden = true;
    if (notfound) notfound.hidden = false;
    document.title = "Página não encontrada — Fashion+";
    return;
  }

  document.title = data.title + " — Fashion+";

  function blockHTML(b, i) {
    if (b.type === "text") {
      return '<section class="page-section">' +
        (b.heading ? '<h2 class="page-section__title">' + esc(b.heading) + "</h2>" : "") +
        (b.body || []).map(function (p) { return '<p class="page-p">' + esc(p) + "</p>"; }).join("") +
        "</section>";
    }
    if (b.type === "list") {
      var tag = b.ordered ? "ol" : "ul";
      return '<section class="page-section">' +
        (b.heading ? '<h2 class="page-section__title">' + esc(b.heading) + "</h2>" : "") +
        "<" + tag + ' class="page-list' + (b.ordered ? " page-list--ordered" : "") + '">' +
        (b.items || []).map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
        "</" + tag + "></section>";
    }
    if (b.type === "contact") {
      return '<section class="page-section">' +
        (b.heading ? '<h2 class="page-section__title">' + esc(b.heading) + "</h2>" : "") +
        '<ul class="page-contact">' +
        (b.items || []).map(function (it) {
          return '<li class="page-contact__item">' +
            '<span class="page-contact__label">' + esc(it.label) + "</span>" +
            '<span class="page-contact__value">' + esc(it.value) + "</span>" +
            (it.note ? '<span class="page-contact__note">' + esc(it.note) + "</span>" : "") +
            "</li>";
        }).join("") +
        "</ul></section>";
    }
    if (b.type === "faq") {
      return '<section class="page-section page-faq">' +
        (b.heading ? '<h2 class="page-section__title">' + esc(b.heading) + "</h2>" : "") +
        (b.items || []).map(function (qa, j) {
          var pid = "faq-panel-" + i + "-" + j;
          return '<div class="page-acc">' +
            '<button type="button" class="page-acc__trigger" aria-expanded="false" aria-controls="' + pid + '">' +
              "<span>" + esc(qa.q) + "</span>" +
              '<svg class="page-acc__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            "</button>" +
            '<div class="page-acc__panel" id="' + pid + '" hidden><p>' + esc(qa.a) + "</p></div>" +
            "</div>";
        }).join("") +
        "</section>";
    }
    if (b.type === "note") {
      return '<p class="page-note">' + esc(b.body) + "</p>";
    }
    return "";
  }

  var html =
    '<p class="page__eyebrow">' + esc(data.eyebrow || "Fashion+") + "</p>" +
    '<h1 class="page__title">' + esc(data.title) + "</h1>" +
    (data.lead ? '<p class="page__lead">' + esc(data.lead) + "</p>" : "") +
    '<div class="page__body">' + (data.blocks || []).map(blockHTML).join("") + "</div>" +
    '<a class="page__back" href="index.html">← Voltar à loja</a>';

  article.innerHTML = html;
  article.hidden = false;

  // Accordions das Dúvidas frequentes.
  article.addEventListener("click", function (e) {
    var trigger = e.target.closest(".page-acc__trigger");
    if (!trigger) return;
    var open = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", open ? "false" : "true");
    var panel = document.getElementById(trigger.getAttribute("aria-controls"));
    if (panel) panel.hidden = open;
  });
})();
