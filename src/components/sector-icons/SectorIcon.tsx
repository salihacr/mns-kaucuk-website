import type { SectorSlug } from "@/data/site";

import { AviationIcon } from "./AviationIcon";
import { DefenseIcon } from "./DefenseIcon";
import { MarineIcon } from "./MarineIcon";
import { LogisticsIcon } from "./LogisticsIcon";
import { SteelIcon } from "./SteelIcon";
import { HeavyIndustryIcon } from "./HeavyIndustryIcon";

const sectorIcons = {
  havacilik: AviationIcon,
  savunma: DefenseIcon,
  denizcilik: MarineIcon,
  lojistik: LogisticsIcon,
  "demir-celik": SteelIcon,
  "agir-sanayi": HeavyIndustryIcon,
} satisfies Record<SectorSlug, () => React.JSX.Element>;

export function SectorIcon({ slug }: { slug: SectorSlug }) {
  const Icon = sectorIcons[slug];
  return <Icon />;
}
