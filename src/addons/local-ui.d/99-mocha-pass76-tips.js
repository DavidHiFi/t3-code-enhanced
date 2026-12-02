// Pass 76 tips (2026-12-02): every native square tooltip becomes a Mocha one.
// Windows draws `title` tooltips itself (square, light, unstyled). On hover this moves the
// element's title into data-t3m-title (so Windows never shows it) and draws a small tooltip
// styled by 99-mocha-pass76-zero-miss.css. Screen readers keep the text through aria-label.
// Rollback: delete this file and reload the window.
(() => {
  if (window.__t3mTips) return;
  window.__t3mTips = true;

  let tip = null;
  let timer = 0;
  let owner = null;

  function hide() {
    clearTimeout(timer);
    owner = null;
    if (tip) tip.style.display = "none";
  }

  // The edges a tooltip must clear: the element itself plus any framed dock hugging it.
  function clearance(el) {
    const r = el.getBoundingClientRect();
    let below = r.bottom, above = r.top;
    for (let n = el.parentElement, i = 0; n && i < 5; n = n.parentElement, i++) {
      const c = getComputedStyle(n);
      const framed = parseFloat(c.borderTopWidth) > 0 || c.boxShadow !== "none" || c.backgroundImage !== "none";
      if (!framed) continue;
      const nr = n.getBoundingClientRect();
      if (nr.bottom - r.bottom < 24) below = Math.max(below, nr.bottom);
      if (r.top - nr.top < 24) above = Math.min(above, nr.top);
    }
    return { r, below, above };
  }

  // The app's own tooltips sit a few pixels off their button, which lands them on the
  // dock's edge. Nudge each one clear of the dock, 8px past it, above or below.
  let lastTarget = null;
  function nudge(pop) {
    setTimeout(() => {
      if (!pop.isConnected || !lastTarget || !lastTarget.isConnected) return;
      pop.style.translate = "";
      const { r, below, above } = clearance(lastTarget);
      const p = pop.getBoundingClientRect();
      if (!p.height) return;
      if (p.top >= r.bottom - 2 && p.top < below + 8) pop.style.translate = "0 " + Math.round(below + 8 - p.top) + "px";
      else if (p.bottom <= r.top + 2 && p.bottom > above - 8) pop.style.translate = "0 " + Math.round(above - 8 - p.bottom) + "px";
    }, 0);
  }
  const watched = new WeakSet();
  function track(pop) {
    nudge(pop);
    const host = pop.parentElement;
    if (!host || watched.has(host)) return;
    watched.add(host);
    new MutationObserver(() => nudge(pop)).observe(host, { attributes: true, attributeFilter: ["style", "data-side"] });
  }
  new MutationObserver((muts) => {
    for (const m of muts) for (const n of m.addedNodes) {
      if (!(n instanceof Element)) continue;
      if (n.matches('[data-slot="tooltip-popup"]')) track(n);
      for (const p of n.querySelectorAll('[data-slot="tooltip-popup"]')) track(p);
    }
  }).observe(document.body, { childList: true, subtree: true });

  function show(el) {
    const text = el.getAttribute("data-t3m-title");
    if (!text || !el.isConnected) return;
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "t3m-tip";
      tip.setAttribute("role", "tooltip");
      tip.style.cssText = "position:fixed;z-index:2147483646;pointer-events:none;max-width:320px;white-space:pre-wrap;display:none";
      document.body.append(tip);
    }
    tip.textContent = text;
    tip.style.display = "block";
    const r = el.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    const { below, above } = clearance(el);
    let top = below + 8;
    if (top + t.height > innerHeight - 4) top = above - t.height - 8;
    let left = r.left + r.width / 2 - t.width / 2;
    left = Math.max(4, Math.min(left, innerWidth - t.width - 4));
    tip.style.top = Math.round(top) + "px";
    tip.style.left = Math.round(left) + "px";
  }

  document.addEventListener("pointerover", (e) => {
    if (e.target instanceof Element) lastTarget = e.target.closest("button, a, [role=button]") || e.target;
    const el = e.target instanceof Element ? e.target.closest("[title], [data-t3m-title]") : null;
    if (!el || el === owner) return;
    hide();
    if (el.hasAttribute("title")) {
      const text = el.getAttribute("title");
      el.removeAttribute("title");
      if (!text) return;
      el.setAttribute("data-t3m-title", text);
      if (!el.hasAttribute("aria-label") && !el.textContent.trim()) el.setAttribute("aria-label", text);
    }
    owner = el;
    timer = setTimeout(() => show(el), 450);
  }, true);

  document.addEventListener("pointerout", (e) => {
    if (!owner) return;
    const to = e.relatedTarget;
    if (to instanceof Node && owner.contains(to)) return;
    hide();
  }, true);

  for (const type of ["pointerdown", "wheel", "keydown", "blur"]) {
    window.addEventListener(type, hide, true);
  }
})();
