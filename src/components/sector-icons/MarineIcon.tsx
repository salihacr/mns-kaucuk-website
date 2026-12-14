import { SectorSvg } from "./SectorSvg";

export function MarineIcon() {
  return (
    <SectorSvg>
      <circle cx="16" cy="6.8" r="2.7" fill="currentColor" fillOpacity="0.18" />
      <path d="M16 9.5V25.5" />
      <path d="M10.5 13H21.5" />
      <path d="M6.5 18.2C6.5 23.2 10.8 26.2 16 26.2C21.2 26.2 25.5 23.2 25.5 18.2" />
      <path d="M4.5 19.6L6.5 17.5L8.7 19.4M27.5 19.6L25.5 17.5L23.3 19.4" />
      <path d="M9 28.8C11.2 27.6 13.8 27.6 16 28.8C18.2 30 20.8 30 23 28.8" strokeWidth="1.2" opacity="0.72" />
    </SectorSvg>
  );
}
