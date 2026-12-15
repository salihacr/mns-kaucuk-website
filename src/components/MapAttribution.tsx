/**
 * Harita verisinin lisansının (ODbL / OpenMapTiles) istediği asgari kaynak gösterimi.
 * Tamamen kaldırılamaz; küçük ve sade tutulur.
 */
export function MapAttribution({ className }: { className?: string }) {
  return (
    <span className={className}>
      ©{" "}
      <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener noreferrer">
        OpenMapTiles
      </a>{" "}
      ©{" "}
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
        OpenStreetMap
      </a>
    </span>
  );
}
