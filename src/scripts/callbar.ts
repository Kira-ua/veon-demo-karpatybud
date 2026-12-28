// Phone call bar: after the first screen, until the contacts block.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.querySelector("#hero");
const contacts = document.querySelector("#contacts");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let pastHero = false;
  let atContacts = false;
  const sync = () => { bar.inert = !pastHero || atContacts; };
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }, { rootMargin: "-60px 0px 0px 0px" }).observe(hero);
  // Contacts and everything below them already show the same actions.
  new IntersectionObserver(([e]) => { atContacts = e.isIntersecting || e.boundingClientRect.top < 0; sync(); }).observe(contacts);
}
export {};
