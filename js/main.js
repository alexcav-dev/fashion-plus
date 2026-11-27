/* =============================================================================
   Fashion+ — Navegação por scroll (Sprint 1)
   Scroll suave dos botões/CTA até as seções-destino, compensando o header fixo.
   ============================================================================= */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /**
   * Rola suavemente até o elemento-alvo, descontando a altura do header fixo.
   * @param {HTMLElement} target
   */
  function scrollToTarget(target) {
    var headerHeight = header ? header.offsetHeight : 0;
    var top =
      target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  }

  var links = document.querySelectorAll("a[data-scroll]");

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var hash = link.getAttribute("href");
      if (!hash || hash.charAt(0) !== "#") {
        return;
      }

      var target = document.querySelector(hash);
      if (!target) {
        return; // destino ainda não existe: não bloqueia o comportamento padrão
      }

      event.preventDefault();
      scrollToTarget(target);

      // Atualiza a URL sem salto brusco, preservando o histórico de navegação.
      if (window.history && window.history.pushState) {
        window.history.pushState(null, "", hash);
      }

      // Move o foco para o destino (acessibilidade), sem rolar novamente.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
})();

/* =============================================================================
   Fashion+ — Header minimalista (Sprint header)
   (1) Fundo do header: transparente sobre a Hero e claro ao rolar.
   (2) Menu (sobreposição) com as categorias: abrir, fechar, Esc e foco.
   ============================================================================= */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  if (!header) {
    return;
  }

  var hero = document.querySelector(".hero");

  // (1) Alterna o estado do header conforme a rolagem.
  //     Em páginas sem Hero (ex.: categorias), mantém o estado claro sempre.
  function updateHeader() {
    if (!hero) {
      header.classList.add("is-scrolled");
      return;
    }
    var limit = Math.max(40, hero.offsetHeight - header.offsetHeight);
    header.classList.toggle("is-scrolled", window.pageYOffset > limit);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
  updateHeader();

  // (2) Menu em sobreposição.
  var overlay = document.getElementById("menu-overlay");
  var menuBtn = document.getElementById("menu-btn");
  var menuClose = document.getElementById("menu-close");

  if (!overlay || !menuBtn) {
    return;
  }

  var lastFocused = null;

  function openMenu() {
    lastFocused = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    var first = overlay.querySelector(".menu-close");
    if (first) {
      first.focus();
    }
  }

  function closeMenu() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  menuBtn.addEventListener("click", openMenu);
  if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
  }

  // Fecha ao clicar na área externa (scrim) do painel.
  overlay.querySelectorAll("[data-menu-dismiss]").forEach(function (el) {
    el.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) {
      closeMenu();
    }
  });

  // Ao escolher uma categoria, fecha o menu (o scroll é tratado pelo handler
  // de [data-scroll]; destinos inexistentes apenas não rolam, sem inventar rota).
  overlay.querySelectorAll("[data-menu-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });
})();
