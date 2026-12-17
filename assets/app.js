/* 楼下30 · 前端逻辑（纯静态：数据存 localStorage） */
(function () {
  const KEY = { cart: "lx30_cart", orders: "lx30_orders", addr: "lx30_addr" };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const money = (n) => "¥" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "");
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const qs = (k) => new URLSearchParams(location.search).get(k);

  const api = {
    money, read, write, qs, $, $$,
    product: (id) => (window.DATA.products || []).find((p) => p.id === id),
    cart() { return read(KEY.cart, {}); },
    cartItems() {
      const c = this.cart();
      return Object.keys(c).map((id) => ({ p: this.product(id), qty: c[id] })).filter((x) => x.p);
    },
    cartCount() { return Object.values(this.cart()).reduce((a, b) => a + b, 0); },
    cartTotal() { return this.cartItems().reduce((s, x) => s + x.p.price * x.qty, 0); },
    add(id, qty) {
      const c = this.cart(); c[id] = (c[id] || 0) + (qty || 1);
      const p = this.product(id);
      if (p && c[id] > p.stock) c[id] = p.stock;
      write(KEY.cart, c); this.syncBadge(); return c[id];
    },
    setQty(id, qty) {
      const c = this.cart(); const p = this.product(id);
      qty = Math.max(0, Math.min(qty, p ? p.stock : 99));
      if (!qty) delete c[id]; else c[id] = qty;
      write(KEY.cart, c); this.syncBadge();
    },
    shipping(total) {
      const s = window.DATA.shipping;
      return total >= s.freeAt || total === 0 ? 0 : s.fee;
    },
    orders() { return read(KEY.orders, []); },
    addOrder(o) { const l = this.orders(); l.unshift(o); write(KEY.orders, l); },
    addr() { return read(KEY.addr, null); },
    saveAddr(a) { write(KEY.addr, a); },
    syncBadge() {
      const n = this.cartCount();
      $$("[data-cart-badge]").forEach((el) => {
        el.textContent = n; el.style.display = n ? "inline-block" : "none";
      });
    },
    toast(msg) {
      let t = $("#toast");
      if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
      t.textContent = msg; t.classList.add("show");
      clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600);
    },
    mountArt(root) {
      $$("[data-art]", root || document).forEach((el) => {
        const k = el.getAttribute("data-art");
        if (window.ART && window.ART[k]) el.innerHTML = window.ART[k];
      });
    },
    emptyBox(text) {
      return `<div class="empty">
        <svg viewBox="0 0 120 120" fill="none" stroke="#B9C6D3" stroke-width="3">
          <rect x="22" y="38" width="76" height="52" rx="8"/><path d="M34 38c0-12 12-18 26-18s26 6 26 18"/>
          <path d="M44 62h32M44 74h20" stroke-linecap="round"/>
        </svg><div>${text}</div></div>`;
    }
  };

  window.APP = api;
  document.addEventListener("DOMContentLoaded", () => api.syncBadge());
})();
