// Full-screen menu under 70rem. The native dialog gives Esc, focus trapping and focus return.
const menu = document.querySelector<HTMLDialogElement>("#menu");
const open = document.querySelector<HTMLButtonElement>(".menu-open");
if (menu && open) {
  open.addEventListener("click", () => menu.showModal());
  menu.querySelector(".menu-close")?.addEventListener("click", () => menu.close());
  menu.addEventListener("click", (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    // Close first: closing returns focus to the button, then the anchor scrolls the page.
    menu.close();
  });
  window.matchMedia("(min-width: 70rem)").addEventListener("change", (e) => { if (e.matches) menu.close(); });
}
export {};
