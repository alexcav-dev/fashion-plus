/* =============================================================================
   Fashion+ — Página de categoria (genérica e reutilizável)
   Mesma lógica aprovada na categoria Feminino (grid + filtros combináveis +
   ordenação), porém parametrizada: a categoria vem do atributo data-category do
   #catalog-grid. Lê os dados de js/catalog.js e reutiliza os mesmos componentes,
   classes e comportamentos. Integra-se a favoritos e à PDP reutilizável.
   Hoje usada pela categoria Masculino; pronta para outras categorias.
   ============================================================================= */
(function () {
  "use strict";

  var grid = document.getElementById("catalog-grid");
  if (!grid || typeof FASHION_PLUS_CATALOG === "undefined") {
    return;
  }

  var CATEGORY = grid.getAttribute("data-category") || "Feminino";
  // Rótulo de "tamanho" configurável por categoria (ex.: "Nº" para Calçados).
  var SIZE_LABEL = grid.getAttribute("data-size-label") || "Tam";
  var products = FASHION_PLUS_CATALOG.filter(function (p) {
    return p.category === CATEGORY;
  });

  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  var SIZE_ORDER = ["PP", "P", "M", "G", "GG", "XGG"];
  var COLOR_SWATCH = {
    "Roxo": "#8C45C8",
    "Lilás": "#8C45C8",
    "Coral": "#F58870",
    "Vermelho": "#C0392B",
    "Vinho": "#6E2433",
    "Off-white": "#F1EBE4",
    "Branco": "#FFFFFF",
    "Preto": "#232323",
    "Grafite": "#3A3A3F",
    "Cinza": "#B6B2B8",
    "Azul": "#9BB4D4",
    "Azul-marinho": "#2A3A5A",
    "Verde": "#3F8F6E",
    "Verde-militar": "#5A5F3A",
    "Marrom": "#8A6A4A",
    "Caramelo": "#B5793A",
    "Bege": "#D8C7B2",
    "Rosa": "#E7B9CC",
    "Dourado": "#C9A24B",
    "Prata": "#C0C3C8"
  };
  var PRICE_RANGES = [
    { id: "ate-199", label: "Até R$ 199", min: 0, max: 199.999 },
    { id: "200-299", label: "R$ 200 a R$ 299", min: 200, max: 299.999 },
    { id: "300-399", label: "R$ 300 a R$ 399", min: 300, max: 399.999 },
    { id: "400-mais", label: "Acima de R$ 400", min: 400, max: Infinity }
  ];

  var state = { type: [], size: [], color: [], price: [], sort: "relevancia" };

  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function uniq(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }

  var types = uniq(products.map(function (p) { return p.type; })).sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
  // Tamanhos presentes nos produtos, ordenados: letras pela ordem padrão,
  // numerações (calçados) em ordem numérica crescente.
  var sizes = uniq([].concat.apply([], products.map(function (p) { return p.sizes; }))).sort(function (a, b) {
    var ia = SIZE_ORDER.indexOf(a), ib = SIZE_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    var na = parseFloat(a), nb = parseFloat(b);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return String(a).localeCompare(String(b), "pt-BR");
  });
  var colors = uniq(products.map(function (p) { return p.color; })).sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
  var ranges = PRICE_RANGES.filter(function (r) { return products.some(function (p) { return p.price >= r.min && p.price <= r.max; }); });

  function renderFilterControls() {
    var typeBox = document.getElementById("filter-type");
    typeBox.innerHTML = types.map(function (t) {
      return '<label class="filter-check"><input type="checkbox" value="' + esc(t) + '" data-group="type" /> <span>' + esc(t) + "</span></label>";
    }).join("");

    // Categorias sem numeração/tamanho (ex.: Acessórios) podem omitir este filtro.
    var sizeBox = document.getElementById("filter-size");
    if (sizeBox) {
      sizeBox.innerHTML = sizes.map(function (s) {
        return '<button type="button" class="filter-chip" data-group="size" data-value="' + esc(s) + '" aria-pressed="false">' + esc(s) + "</button>";
      }).join("");
    }

    var colorBox = document.getElementById("filter-color");
    colorBox.innerHTML = colors.map(function (c) {
      var sw = COLOR_SWATCH[c] || "#ccc";
      return '<button type="button" class="filter-chip filter-chip--color" data-group="color" data-value="' + esc(c) + '" aria-pressed="false">' +
        '<span class="filter-swatch" style="background:' + sw + '"></span>' + esc(c) + "</button>";
    }).join("");

    var priceBox = document.getElementById("filter-price");
    priceBox.innerHTML = ranges.map(function (r) {
      return '<label class="filter-check"><input type="checkbox" value="' + esc(r.id) + '" data-group="price" /> <span>' + esc(r.label) + "</span></label>";
    }).join("");
  }

  function matchesPrice(p) {
    if (!state.price.length) return true;
    return state.price.some(function (id) {
      var r = PRICE_RANGES.filter(function (x) { return x.id === id; })[0];
      return r && p.price >= r.min && p.price <= r.max;
    });
  }
  function getFiltered() {
    return products.filter(function (p) {
      if (state.type.length && state.type.indexOf(p.type) === -1) return false;
      if (state.color.length && state.color.indexOf(p.color) === -1) return false;
      if (state.size.length && !state.size.some(function (s) { return p.sizes.indexOf(s) !== -1; })) return false;
      if (!matchesPrice(p)) return false;
      return true;
    });
  }
  function applySort(list) {
    var arr = list.slice();
    if (state.sort === "menor-preco") arr.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "maior-preco") arr.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "novidades") arr.sort(function (a, b) { return (b.novidade === true) - (a.novidade === true); });
    return arr;
  }

  function cardHTML(p) {
    return '<li class="product-card" data-product-id="' + esc(p.id) + '">' +
      '<a class="product-card__link" href="produto.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(p.name) + '">' +
      '<div class="product-card__media">' +
      '<img class="product-card__img" src="' + esc(p.image) + '" alt="' + esc(p.alt || p.name) + '" loading="lazy" width="800" height="1000" />' +
      '<span class="product-card__tag">' + esc(p.type) + "</span>" +
      (p.novidade ? '<span class="product-card__flag">Novidade</span>' : "") +
      '<button type="button" class="product-card__fav" data-fav-id="' + esc(p.id) + '" data-fav-name="' + esc(p.name) + '" aria-pressed="false" aria-label="Adicionar ' + esc(p.name) + ' aos favoritos">' +
      '<svg class="product-card__fav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-9.3-9A4.8 4.8 0 0 1 12 6.6 4.8 4.8 0 0 1 21.3 11C19 15.5 12 20 12 20Z"/></svg>' +
      "</button>" +
      "</div>" +
      '<div class="product-card__body">' +
      '<h3 class="product-card__name">' + esc(p.name) + "</h3>" +
      '<p class="product-card__price">' + esc(brl.format(p.price)) + "</p>" +
      (p.sizes && p.sizes.length ? '<p class="product-card__meta">' + SIZE_LABEL + ": " + p.sizes.map(esc).join(" · ") + "</p>" : "") +
      "</div></a></li>";
  }

  var countEl = document.getElementById("catalog-count");
  var emptyEl = document.getElementById("catalog-empty");
  var activeEl = document.getElementById("active-filters");
  var filterCountEl = document.getElementById("filter-count");
  var resultCountEl = document.getElementById("filter-result-count");

  function activeChips() {
    var chips = [];
    state.type.forEach(function (v) { chips.push({ group: "type", value: v, label: "Tipo: " + v }); });
    state.size.forEach(function (v) { chips.push({ group: "size", value: v, label: SIZE_LABEL + ": " + v }); });
    state.color.forEach(function (v) { chips.push({ group: "color", value: v, label: "Cor: " + v }); });
    state.price.forEach(function (v) {
      var r = PRICE_RANGES.filter(function (x) { return x.id === v; })[0];
      chips.push({ group: "price", value: v, label: r ? r.label : v });
    });
    return chips;
  }

  function render() {
    var list = applySort(getFiltered());
    grid.innerHTML = list.map(cardHTML).join("");
    if (window.FashionFav) window.FashionFav.syncHearts();
    countEl.textContent = list.length + (list.length === 1 ? " produto" : " produtos");
    if (resultCountEl) resultCountEl.textContent = String(list.length);
    emptyEl.hidden = list.length !== 0;

    var chips = activeChips();
    if (filterCountEl) {
      filterCountEl.textContent = String(chips.length);
      filterCountEl.hidden = chips.length === 0;
    }
    if (chips.length) {
      activeEl.hidden = false;
      activeEl.innerHTML = chips.map(function (c) {
        return '<button type="button" class="active-chip" data-group="' + c.group + '" data-value="' + esc(c.value) + '">' +
          esc(c.label) + ' <span aria-hidden="true">&times;</span></button>';
      }).join("") + '<button type="button" class="active-clear" id="active-clear">Limpar tudo</button>';
    } else {
      activeEl.hidden = true;
      activeEl.innerHTML = "";
    }
  }

  function toggleValue(group, value) {
    var i = state[group].indexOf(value);
    if (i === -1) state[group].push(value); else state[group].splice(i, 1);
  }
  function clearAll() {
    state.type = []; state.size = []; state.color = []; state.price = [];
    document.querySelectorAll('#filter-panel input[type="checkbox"]').forEach(function (c) { c.checked = false; });
    document.querySelectorAll('#filter-panel .filter-chip').forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
    render();
  }

  function wireFilters() {
    document.getElementById("filter-panel").addEventListener("change", function (e) {
      var cb = e.target;
      if (cb.matches('input[type="checkbox"][data-group]')) {
        toggleValue(cb.getAttribute("data-group"), cb.value);
        render();
      }
    });
    document.getElementById("filter-panel").addEventListener("click", function (e) {
      var chip = e.target.closest(".filter-chip");
      if (chip) {
        var pressed = chip.getAttribute("aria-pressed") === "true";
        chip.setAttribute("aria-pressed", pressed ? "false" : "true");
        toggleValue(chip.getAttribute("data-group"), chip.getAttribute("data-value"));
        render();
      }
    });
    activeEl.addEventListener("click", function (e) {
      if (e.target.closest("#active-clear")) { clearAll(); return; }
      var chip = e.target.closest(".active-chip");
      if (chip) {
        var g = chip.getAttribute("data-group"), v = chip.getAttribute("data-value");
        toggleValue(g, v);
        syncControl(g, v);
        render();
      }
    });
    document.getElementById("sort-select").addEventListener("change", function (e) {
      state.sort = e.target.value;
      render();
    });
    var clearBtn = document.getElementById("filter-clear");
    if (clearBtn) clearBtn.addEventListener("click", clearAll);
  }

  function syncControl(group, value) {
    if (group === "size" || group === "color") {
      var chip = document.querySelector('#filter-panel .filter-chip[data-group="' + group + '"][data-value="' + CSS.escape(value) + '"]');
      if (chip) chip.setAttribute("aria-pressed", "false");
    } else {
      var cb = document.querySelector('#filter-panel input[data-group="' + group + '"][value="' + CSS.escape(value) + '"]');
      if (cb) cb.checked = false;
    }
  }

  function wireDrawer() {
    var drawer = document.getElementById("filter-panel");
    var openBtn = document.getElementById("filter-btn");
    var closeBtn = document.getElementById("filter-close");
    var applyBtn = document.getElementById("filter-apply");
    if (!drawer || !openBtn) return;
    var lastFocused = null;
    function open() {
      lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }
    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (applyBtn) applyBtn.addEventListener("click", close);
    drawer.querySelectorAll("[data-filter-dismiss]").forEach(function (el) { el.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });
  }

  renderFilterControls();
  wireFilters();
  wireDrawer();
  render();
})();
