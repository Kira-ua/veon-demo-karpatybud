// Under 70rem the three towers become disclosures: the title turns into a button. On a wide screen it is plain text again.
const kits = [...document.querySelectorAll<HTMLElement>(".kit")];
const list = window.matchMedia("(max-width: 69.99rem)");

function apply() {
  for (const kit of kits) {
    const title = kit.querySelector<HTMLElement>("[data-kit-title]");
    const name = title?.querySelector<HTMLElement>(".kit__name");
    const body = kit.querySelector<HTMLElement>(".kit__body");
    if (!title || !name || !body) continue;
    const old = name.querySelector("button");
    if (list.matches && !old) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = name.textContent;
      b.setAttribute("aria-controls", body.id);
      b.setAttribute("aria-expanded", String(kit.hasAttribute("data-open")));
      b.addEventListener("click", () => b.setAttribute("aria-expanded", String(kit.toggleAttribute("data-open"))));
      name.replaceChildren(b);
    } else if (!list.matches && old) {
      name.textContent = old.textContent;
    }
  }
}
apply();
list.addEventListener("change", apply);
export {};
