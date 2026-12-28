// Price level switch, open project and the first growth of the diagram.
const root = document.querySelector<HTMLElement>("#projects");
const chart = root?.querySelector<HTMLElement>(".chart");
const wide = window.matchMedia("(min-width: 70rem)");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

if (root && chart) {
  /* 1. Level: one choice for every price of the block */
  const radios = [...root.querySelectorAll<HTMLInputElement>('input[name="kit"]')];
  const status = root.querySelector<HTMLElement>("[data-kit-status]");
  const setKit = (value: string, announce = true) => {
    const radio = radios.find((r) => r.value === value);
    if (!radio) return;
    radio.checked = true;
    root.dataset.kit = value;
    if (announce && status) status.textContent = `Показано ціни комплектації «${radio.dataset.name}»`;
  };
  radios.forEach((r) => r.addEventListener("change", () => setKit(r.value)));
  document.querySelectorAll<HTMLElement>("[data-set-kit]").forEach((a) => a.addEventListener("click", () => setKit(a.dataset.setKit!)));
  // The browser may restore a radio after reload or "back".
  const restored = radios.find((r) => r.checked);
  if (restored) setKit(restored.value, false);
  window.addEventListener("pageshow", () => { const r = radios.find((x) => x.checked); if (r) setKit(r.value, false); });

  /* 2. Open project: always one on a wide screen, none or one in the list */
  const items = [...chart.querySelectorAll<HTMLElement>(".project")];
  const button = (el: HTMLElement) => el.querySelector<HTMLButtonElement>(".column")!;
  const show = (target: HTMLElement | null) => {
    for (const el of items) {
      const open = el === target;
      el.classList.toggle("is-open", open);
      el.classList.remove("is-opening");
      button(el).setAttribute("aria-expanded", String(open));
    }
  };
  /* On a wide screen the open project stands under the diagram: bring all of it into view.
     It rests on the lower edge, so the pressed column stays visible above it; a taller one (Nordis) keeps its name and prices. */
  const reveal = (el: HTMLElement) => {
    const detail = el.querySelector<HTMLElement>(".detail")!;
    const { top, bottom } = detail.getBoundingClientRect();
    const margin = getComputedStyle(detail);
    const below = bottom + parseFloat(margin.scrollMarginBottom) - window.innerHeight;
    const above = top - parseFloat(margin.scrollMarginTop);
    const by = below > 0 ? below : Math.min(above, 0);
    if (Math.abs(by) > 1) window.scrollBy({ top: by, behavior: calm.matches ? "instant" : "smooth" });
  };
  const load = (el: HTMLElement) => el.querySelectorAll<HTMLImageElement>(".detail img").forEach((img) => { img.loading = "eager"; });
  if (!wide.matches) show(null);
  chart.classList.add("is-ready");
  wide.addEventListener("change", () => { if (wide.matches && !items.some((el) => el.classList.contains("is-open"))) show(items[1]); });
  for (const el of items) {
    const b = button(el);
    b.addEventListener("pointerenter", () => load(el), { once: true });
    b.addEventListener("focus", () => load(el), { once: true });
    b.addEventListener("click", () => {
      const open = el.classList.contains("is-open");
      if (open) { if (wide.matches) reveal(el); else show(null); return; }
      const before = b.getBoundingClientRect().top;
      load(el);
      show(el);
      el.classList.add("is-opening");
      el.querySelector(".reveal")?.addEventListener("animationend", () => el.classList.remove("is-opening"), { once: true });
      // In the list a project closed above must not push the pressed row off the screen.
      const shift = b.getBoundingClientRect().top - before;
      if (wide.matches) reveal(el);
      else if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: "instant" });
    });
  }

  /* 3. First show: bars grow from their base, once */
  if (!calm.matches && "IntersectionObserver" in window && chart.getBoundingClientRect().top > window.innerHeight) {
    chart.classList.add("is-waiting");
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      chart.classList.remove("is-waiting");
      io.disconnect();
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(chart);
  }
}
export {};
