/* =============================================================================
   Fashion+ — Sacola (bag) persistente
   Módulo global simples, sem dependências. Guarda os itens em localStorage para
   que a sacola persista durante a navegação entre páginas. Atualiza o indicador
   (badge) do Header em todas as páginas que o incluam. Sem checkout, sem estoque.
   Uso: FashionBag.add({ id, name, price, image, size, qty }); FashionBag.count();
   ============================================================================= */
window.FashionBag = (function () {
  "use strict";

  var KEY = "fashionplus_bag_v1";
  var EVENT = "fashionplus:bag-changed";

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function write(list) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
      /* armazenamento indisponível: a sessão segue sem persistência */
    }
    updateIndicator();
    document.dispatchEvent(new CustomEvent(EVENT));
  }

  function count() {
    return read().reduce(function (sum, item) {
      return sum + (Number(item.qty) || 0);
    }, 0);
  }

  // Adiciona um item. Se o mesmo produto + tamanho já existir, soma a quantidade.
  function add(item) {
    if (!item || !item.id) return read();
    var qty = Math.max(1, parseInt(item.qty, 10) || 1);
    var size = item.size || null;
    var list = read();
    var existing = list.filter(function (it) {
      return it.id === item.id && (it.size || null) === size;
    })[0];

    if (existing) {
      existing.qty = (Number(existing.qty) || 0) + qty;
    } else {
      list.push({
        id: item.id,
        name: item.name || "",
        price: Number(item.price) || 0,
        image: item.image || "",
        size: size,
        qty: qty
      });
    }
    write(list);
    return list;
  }

  // Remove uma linha (produto + tamanho) da sacola.
  function remove(id, size) {
    size = size || null;
    var list = read().filter(function (it) {
      return !(it.id === id && (it.size || null) === size);
    });
    write(list);
    return list;
  }

  // Define a quantidade de uma linha (mínimo 1).
  function setQty(id, size, qty) {
    size = size || null;
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var list = read();
    list.forEach(function (it) {
      if (it.id === id && (it.size || null) === size) it.qty = qty;
    });
    write(list);
    return list;
  }

  // Soma dos preços × quantidade (subtotal).
  function subtotal() {
    return read().reduce(function (sum, it) {
      return sum + (Number(it.price) || 0) * (Number(it.qty) || 0);
    }, 0);
  }

  // Atualiza o(s) badge(s) da sacola no Header. Mantém o comportamento visual
  // existente (badge sempre presente), apenas refletindo a quantidade real.
  function updateIndicator() {
    var total = count();
    var badges = document.querySelectorAll(".icon-btn--bag .icon-btn__badge");
    badges.forEach(function (badge) {
      badge.textContent = String(total);
    });
    var bagBtns = document.querySelectorAll(".icon-btn--bag");
    bagBtns.forEach(function (btn) {
      btn.setAttribute(
        "aria-label",
        total === 1 ? "Sacola, 1 item" : "Sacola, " + total + " itens"
      );
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateIndicator);
  } else {
    updateIndicator();
  }
  // Mantém o indicador sincronizado se a sacola mudar em outra aba.
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) {
      updateIndicator();
      document.dispatchEvent(new CustomEvent(EVENT));
    }
  });

  return {
    read: read,
    add: add,
    remove: remove,
    setQty: setQty,
    count: count,
    subtotal: subtotal,
    updateIndicator: updateIndicator,
    STORAGE_KEY: KEY,
    EVENT: EVENT
  };
})();
