import type { CardData } from "@/data/card";

export function fullName(d: CardData): string {
  return `${d.person.firstName} ${d.person.lastName}`;
}

const TR_MAP: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u" };

export function slugify(s: string): string {
  return s
    .replace(/[çğıİöşüÇĞÖŞÜ]/g, (c) => TR_MAP[c])
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function buildLinks(d: CardData) {
  const loc = d.location;
  const target = loc.coords ? `${loc.coords.lat},${loc.coords.lng}` : loc.mapsQuery;
  const wa = d.contact.whatsapp;
  return {
    tel: `tel:${d.contact.mobile.e164}`,
    telLandline: `tel:${d.contact.landline.e164}`,
    mail: `mailto:${d.contact.email}`,
    web: d.contact.website,
    webDisplay: d.contact.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    whatsapp: wa.enabled
      ? `https://wa.me/${wa.e164.replace(/\D/g, "")}${wa.message ? `?text=${encodeURIComponent(wa.message)}` : ""}`
      : null,
    mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(target)}&z=${loc.zoom}&hl=tr&output=embed`,
    directions:
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}` +
      (loc.placeId ? `&destination_place_id=${encodeURIComponent(loc.placeId)}` : ""),
    addressText: loc.lines.join(", "),
  };
}

export function buildVCard(d: CardData): string {
  const v = (s: string) => s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const L = d.location;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N;CHARSET=UTF-8:${v(d.person.lastName)};${v(d.person.firstName)};;;`,
    `FN;CHARSET=UTF-8:${v(fullName(d))}`,
    `ORG;CHARSET=UTF-8:${v(d.company.legalName || d.company.name)}`,
    `TITLE;CHARSET=UTF-8:${v(d.person.title)}`,
    `TEL;TYPE=CELL,VOICE:${d.contact.mobile.e164}`,
    `TEL;TYPE=WORK,VOICE:${d.contact.landline.e164}`,
    `EMAIL;TYPE=INTERNET,WORK:${d.contact.email}`,
    `URL:${d.contact.website}`,
    `ADR;TYPE=WORK;CHARSET=UTF-8:;;${v(L.street)};${v(L.district)};${v(L.city)};;${v(L.country)}`,
  ];
  if (L.coords) lines.push(`GEO:${L.coords.lat};${L.coords.lng}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}
