import type { Locale } from "@/i18n/config";
import { UI } from "@/data/ui";
import { withBasePath } from "@/lib/assetPath";
import { MnsWordmarkSvg } from "./Icons";

/** Ürün görsellerinin köşesindeki tek tip marka rozeti (ana sayfa ve Ürünler sayfası). */
export function ProductBadge({ locale }: { locale: Locale }) {
  return (
    <span className="cap-badge cap-badge--c" aria-hidden="true">
      <img
        src={withBasePath("/assets/logos/mns/mns-emblem-gold-gradient.svg")}
        alt=""
        width={15}
        height={24}
        className="cap-badge__emblem cap-badge__emblem--lg"
      />
      <span className="cap-badge__rule" />
      <span className="cap-badge__stack">
        <span className="cap-badge__wordmark">
          <MnsWordmarkSvg />
        </span>
        <span className="cap-badge__sub">{UI[locale].productBadge}</span>
      </span>
    </span>
  );
}
