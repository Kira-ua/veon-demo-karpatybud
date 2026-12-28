// Contacts and navigation. Source: veon/client.json (company.contacts, socials).
export const phones = {
  build: { label: "+38\u00a0(099)\u00a0130\u00a033\u00a010", href: "tel:+380991303310" },
  second: { label: "+38\u00a0(067)\u00a0130\u00a033\u00a050", href: "tel:+380671303350" },
};
export const telegram = "https://t.me/KarpatyBudKarkas";
export const email = "kbk.frankivsk@gmail.com";
export const offices = [
  { city: "Івано-Франківськ", address: "вул. Івасюка, 19А", query: "Івано-Франківськ, вул. Івасюка, 19А" },
  { city: "Київ", address: "вул. Кирило-Мефодіївська, 2, секція\u00a04, офіс\u00a0409", query: "Київ, вул. Кирило-Мефодіївська, 2" },
];
export const mapUrl = (q: string) => `https://maps.google.com/?q=${encodeURIComponent(q)}`;
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/karpaty_bud_karkas/" },
  { name: "Facebook", url: "https://www.facebook.com/KarpatyBudKarkas/" },
  { name: "YouTube", url: "https://www.youtube.com/@KarpatyBudKarkas" },
  { name: "TikTok", url: "https://www.tiktok.com/@karpaty_bud_karkas" },
];
/** Items without href are pages of the full site (FutureLink). */
export const nav: { label: string; href?: string }[] = [
  { label: "Проєкти", href: "#projects" },
  { label: "Комплектації", href: "#kits" },
  { label: "Побудовано", href: "#built" },
  { label: "Зимовий Ліс 2027", href: "#offer" },
  { label: "Про компанію" },
  { label: "Контакти", href: "#contacts" },
];
export const futureNote = "Розділ у розробці";
