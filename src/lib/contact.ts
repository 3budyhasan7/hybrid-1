/**
 * Hybrid One's own social accounts and contact channels: the single place to edit them.
 * Leave a value empty ("") and its link or button is not shown.
 */
const contact = {
  instagram: "https://www.instagram.com/hybrid1.sa/", // full URL
  tiktok: "", // full URL
  x: "", // full URL
  whatsapp: "", // international format, e.g. 9665XXXXXXXX
  email: "info@hybrid-1.com",
};

export const socials = (["instagram", "tiktok", "x"] as const)
  .map((id) => ({ id, url: contact[id] }))
  .filter((s) => s.url);

export const whatsappUrl = contact.whatsapp && `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`;
export const emailUrl = contact.email && `mailto:${contact.email}`;
