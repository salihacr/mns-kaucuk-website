import Link from "next/link";
import { MnsWordmarkSvg } from "./Icons";

interface BrandLogoProps {
  href: string;
  className?: string;
  ariaLabel?: string;
}

export function BrandLogo({
  href,
  className = "brand",
  ariaLabel = "MNS Kauçuk — Engineered Rubber Solutions",
}: BrandLogoProps) {
  const inner = (
    <>
      <span className="brand-emblem" aria-hidden="true" />
      <span className="brand-text">
        <span className="brand-title">
          <span className="sr-only">MNS KAUÇUK</span>
          <MnsWordmarkSvg />
        </span>
        <span className="brand-sub">ENGINEERED RUBBER SOLUTIONS</span>
      </span>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
