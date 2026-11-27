/* =============================================================================
   Fashion+ — Página de produto (PDP)
   Estrutura única e reutilizável: lê o identificador do produto na URL
   (?id=...), carrega os dados de js/catalog.js e monta a página dinamicamente.
   Seleção de tamanho, quantidade e "Adicionar à sacola" (via FashionBag).
   Sem páginas HTML por produto, sem checkout, sem estoque real.
   Serve a qualquer categoria do catálogo (hoje, Feminino).
   ============================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("pdp");
  if (!root || typeof FASHION_PLUS_CATALOG === "undefined") return;

  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  var COLOR_SWATCH = {
    "Roxo": "#8C45C8", "Lilás": "#8C45C8", "Coral": "#F58870",
    "Vermelho": "#C0392B", "Off-white": "#F1EBE4", "Branco": "#FFFFFF",
    "Preto": "#232323", "Cinza": "#B6B2B8", "Azul": "#9BB4D4",
    "Verde": "#3F8F6E", "Marrom": "#8A6A4A", "Bege": "#D8C7B2", "Rosa": "#E7B9CC"
  };

  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ---- Localiza o produto pelo id da URL ----
  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");
  var product = FASHION_PLUS_CATALOG.filter(function (p) { return p.id === id; })[0];
  var campaignId = params.get("campaign");
  var selectionKey = params.get("selection");
  var campaignContext = window.FashionPlusCampaigns &&
    window.FashionPlusCampaigns.resolve(campaignId, selectionKey);

  var layout = document.getElementById("pdp-layout");
  var notfound = document.getElementById("pdp-notfound");

  if (!product) {
    if (layout) layout.hidden = true;
    if (notfound) notfound.hidden = false;
    var notfoundBack = document.querySelector(".pdp__notfound-back");
    if (notfoundBack && campaignContext) {
      notfoundBack.textContent = "Voltar à seleção";
      notfoundBack.setAttribute("href", window.FashionPlusCampaigns.selectionUrl(campaignId, selectionKey));
    }
    document.title = "Produto não encontrado — Fashion+";
    return;
  }

  // ---- Texto complementar demonstrativo (coerente, sem specs técnicas falsas) ----
  function buildInfo(p) {
    var cor = p.color ? p.color.toLowerCase() : "neutra";
    return [
      {
        title: "Descrição",
        open: true,
        body: p.name + " em tom " + cor + ". Peça da linha " + p.type.toLowerCase() +
          " da Fashion+, pensada para compor looks versáteis, do dia a dia ao fim de " +
          "semana. Conteúdo demonstrativo deste protótipo."
      },
      {
        title: "Composição e tecido",
        body: Array.isArray(p.sizes) && p.sizes.length
          ? "Informação demonstrativa. Tecido de toque confortável e caimento " +
            "alinhado à proposta da peça. As especificações reais seriam exibidas aqui " +
            "no catálogo final."
          : "Informação demonstrativa. Os materiais e as especificações reais seriam " +
            "exibidos aqui no catálogo final."
      },
      {
        title: "Modelagem",
        body: Array.isArray(p.sizes) && p.sizes.length
          ? "Modelagem " + p.type.toLowerCase() + " de uso versátil. A referência de " +
            "medidas está no guia de tamanhos acima para ajudar na escolha."
          : "Modelo " + p.type.toLowerCase() + " de uso versátil, pensado para " +
            "complementar diferentes estilos."
      },
      {
        title: "Cuidados com a peça",
        body: "Siga sempre as orientações da etiqueta. Como referência demonstrativa: " +
          "lavagem delicada, secagem à sombra e passar em temperatura baixa."
      }
    ];
  }

  // ---- Render do conteúdo ----
  document.title = product.name + " — Fashion+";

  var crumb = document.getElementById("pdp-crumb");
  if (crumb) crumb.textContent = product.name;

  // Breadcrumb da categoria (retorno à categoria correta do produto).
  var catCrumb = document.querySelector(".pdp__crumbs a.pdp__crumb");
  if (catCrumb) {
    var CAT_PAGES = { "Feminino": "feminino.html", "Masculino": "masculino.html", "Calçados": "calcados.html", "Acessórios": "acessorios.html" };
    var fromCampaign = campaignContext && window.FashionPlusCampaigns.containsProduct(campaignId, selectionKey, product.id);
    if (fromCampaign) {
      catCrumb.textContent = "Voltar à seleção";
      catCrumb.setAttribute("href", window.FashionPlusCampaigns.selectionUrl(campaignId, selectionKey));
    } else {
      catCrumb.textContent = product.category || "Loja";
      catCrumb.setAttribute("href", CAT_PAGES[product.category] || "index.html");
    }
  }

  var eyebrow = document.getElementById("pdp-eyebrow");
  if (eyebrow) eyebrow.textContent = product.category || "Feminino";

  document.getElementById("pdp-name").textContent = product.name;
  document.getElementById("pdp-price").textContent = brl.format(product.price);

  var img = document.getElementById("pdp-img");
  img.src = product.image;
  img.alt = product.alt || product.name;

  // Cor
  if (product.color) {
    var colorRow = document.getElementById("pdp-color");
    document.getElementById("pdp-color-name").textContent = product.color;
    var sw = document.getElementById("pdp-swatch");
    sw.style.background = COLOR_SWATCH[product.color] || "#ccc";
    colorRow.hidden = false;
  }

  // Tamanhos
  var sizeBlock = document.getElementById("pdp-size-block");
  var sizesBox = document.getElementById("pdp-sizes");
  var sizeMsg = document.getElementById("pdp-size-msg");
  var hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
  var selectedSize = null;

  if (hasSizes) {
    sizesBox.innerHTML = product.sizes.map(function (s) {
      return '<button type="button" class="pdp__size" data-size="' + esc(s) + '" aria-pressed="false">' + esc(s) + "</button>";
    }).join("");
  } else {
    sizeBlock.hidden = true;
  }

  // Accordions
  var accBox = document.getElementById("pdp-accordions");
  accBox.innerHTML = buildInfo(product).map(function (sec, i) {
    var open = sec.open === true;
    return '<div class="pdp__acc">' +
      '<button type="button" class="pdp__acc-trigger" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="acc-panel-' + i + '">' +
      '<span>' + esc(sec.title) + "</span>" +
      '<svg class="pdp__acc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      "</button>" +
      '<div class="pdp__acc-panel" id="acc-panel-' + i + '"' + (open ? "" : " hidden") + '><p>' + esc(sec.body) + "</p></div>" +
      "</div>";
  }).join("");

  // Calçados: adapta o bloco de tamanho para "Numeração" e troca o guia por uma
  // tabela de numeração (comprimento do pé). Demais categorias ficam inalteradas.
  if (product.category === "Calçados") {
    var sizeLabelEl = document.querySelector("#pdp-size-block .pdp__block-label");
    if (sizeLabelEl) sizeLabelEl.textContent = "Numeração";
    var guideToggleEl = document.getElementById("pdp-guide-toggle");
    if (guideToggleEl) guideToggleEl.textContent = "Guia de numeração";
    if (sizeMsg) sizeMsg.textContent = "Selecione uma numeração para continuar.";
    var guideEl = document.getElementById("pdp-guide");
    if (guideEl) {
      guideEl.innerHTML =
        '<p class="pdp__guide-note">Guia demonstrativo — numeração aproximada (comprimento do pé).</p>' +
        '<table class="pdp__guide-table">' +
        '<thead><tr><th>Nº</th><th>Pé (cm)</th></tr></thead><tbody>' +
        '<tr><td>35</td><td>22,7</td></tr>' +
        '<tr><td>36</td><td>23,3</td></tr>' +
        '<tr><td>37</td><td>24,0</td></tr>' +
        '<tr><td>38</td><td>24,7</td></tr>' +
        '<tr><td>39</td><td>25,3</td></tr>' +
        '<tr><td>40</td><td>26,0</td></tr>' +
        '<tr><td>41</td><td>26,7</td></tr>' +
        '<tr><td>42</td><td>27,3</td></tr>' +
        '<tr><td>43</td><td>28,0</td></tr>' +
        '<tr><td>44</td><td>28,7</td></tr>' +
        '</tbody></table>';
    }
  }

  layout.hidden = false;

  // ---- Interações ----
  // Seleção de tamanho
  if (hasSizes) {
    sizesBox.addEventListener("click", function (e) {
      var btn = e.target.closest(".pdp__size");
      if (!btn) return;
      sizesBox.querySelectorAll(".pdp__size").forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      btn.setAttribute("aria-pressed", "true");
      selectedSize = btn.getAttribute("data-size");
      sizeMsg.hidden = true;
      sizesBox.classList.remove("is-invalid");
    });
  }

  // Guia de tamanhos
  var guideToggle = document.getElementById("pdp-guide-toggle");
  var guide = document.getElementById("pdp-guide");
  if (guideToggle && guide) {
    guideToggle.addEventListener("click", function () {
      var open = guide.hidden;
      guide.hidden = !open;
      guideToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Quantidade
  var qty = 1;
  var qtyEl = document.getElementById("pdp-qty");
  document.getElementById("pdp-qty-dec").addEventListener("click", function () {
    if (qty > 1) { qty--; qtyEl.textContent = String(qty); }
  });
  document.getElementById("pdp-qty-inc").addEventListener("click", function () {
    qty++; qtyEl.textContent = String(qty);
  });

  // Accordions (expandir/retrair)
  accBox.addEventListener("click", function (e) {
    var trigger = e.target.closest(".pdp__acc-trigger");
    if (!trigger) return;
    var open = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", open ? "false" : "true");
    var panel = document.getElementById(trigger.getAttribute("aria-controls"));
    if (panel) panel.hidden = open;
  });

  // Adicionar à sacola
  var toast = document.getElementById("pdp-toast");
  var toastText = document.getElementById("pdp-toast-text");
  var toastTimer = null;
  function showToast(msg) {
    if (toastText) toastText.textContent = msg;
    toast.hidden = false;
    // força reflow para reiniciar a transição
    void toast.offsetWidth;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
      setTimeout(function () { toast.hidden = true; }, 260);
    }, 2400);
  }

  document.getElementById("pdp-add").addEventListener("click", function () {
    if (hasSizes && !selectedSize) {
      sizeMsg.hidden = false;
      sizesBox.classList.add("is-invalid");
      sizesBox.scrollIntoView({ behavior: "smooth", block: "center" });
      var firstSize = sizesBox.querySelector(".pdp__size");
      if (firstSize) firstSize.focus();
      return;
    }
    if (window.FashionBag) {
      window.FashionBag.add({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        qty: qty
      });
    }
    var label = selectedSize ? (product.name + " (" + selectedSize + ")") : product.name;
    showToast("Adicionado à sacola · " + label);
  });
})();
