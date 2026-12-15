/**
 * ÜRÜN KATALOĞU — tek kaynak.
 * Ürünler sayfası tüm ürünleri, ana sayfa yalnızca `featured: true` olanları bu sırayla gösterir.
 * Yeni ürün: PRODUCTS listesine bir satır + üç dilde PRODUCT_TEXT girdisi ekleyin.
 */
import type { Locale } from "@/i18n/config";

export type ProductCategory = "seal" | "vib" | "pu" | "profile";
export type ProductFilter = "all" | ProductCategory;

export type ProductId =
  | "oring"
  | "vibration"
  | "diaphragm"
  | "coupling"
  | "oil-seal"
  | "wheel-roller"
  | "rubber-metal"
  | "extrusion"
  | "cable-grommet"
  | "machined-assembly";

export interface Product {
  id: ProductId;
  cat: ProductCategory;
  img: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  { id: "oring", cat: "seal", img: "/assets/products/white-background/oring.webp", featured: true },
  { id: "vibration", cat: "vib", img: "/assets/products/white-background/vibration.webp", featured: true },
  { id: "diaphragm", cat: "seal", img: "/assets/products/white-background/diaphragm.webp", featured: true },
  { id: "coupling", cat: "vib", img: "/assets/products/white-background/coupling.webp", featured: true },
  { id: "oil-seal", cat: "seal", img: "/assets/products/white-background/oil-seal.webp", featured: true },
  { id: "wheel-roller", cat: "pu", img: "/assets/products/white-background/wheel-roller.webp", featured: true },
  { id: "rubber-metal", cat: "vib", img: "/assets/products/white-background/rubber-metal.webp", featured: true },
  { id: "extrusion", cat: "profile", img: "/assets/products/white-background/extrusion.webp" },
  { id: "cable-grommet", cat: "profile", img: "/assets/products/white-background/cable-grommet.webp" },
  { id: "machined-assembly", cat: "vib", img: "/assets/products/white-background/rubber-metal-2.webp" },
];

export interface ProductText {
  title: string;
  desc: string;
  mat: string;
}

export const PRODUCT_TEXT: Record<Locale, Record<ProductId, ProductText>> = {
  tr: {
    "oring": {
      title: "Vana Contaları, O-Ring ve Sızdırmazlık",
      desc: "Hidrolik, pnömatik ve proses hatları için Viton (FKM), Silikon (VMQ), EPDM ve NBR esaslı yüksek dayanımlı vana contaları ve O-ringler.",
      mat: "FKM · VMQ · EPDM · NBR",
    },
    "vibration": {
      title: "Titreşim & Konik Takozlar",
      desc: "Ağır makina, jeneratör ve araç şasileri için eksenel ve radyal dinamik yük sönümleyici titreşim ve konik takozlar.",
      mat: "NR · CR · SBR",
    },
    "diaphragm": {
      title: "Silikon & Kauçuk Diyaframlar",
      desc: "Regülatör, pompa ve endüstriyel valf sistemleri için yüksek esneklik ve sızdırmazlık sunan özel kalıp silikon ve kauçuk diyaframlar.",
      mat: "VMQ · EPDM · NBR",
    },
    "coupling": {
      title: "Pimli, Fıçı & Yıldız Kaplinler",
      desc: "Pompa, kompresör ve ağır tahrik gruplarında tork aktarımını koruyan aşınmaya dayanıklı pimli, fıçı ve yıldız kaplin lastikleri.",
      mat: "NBR · PU · NR",
    },
    "oil-seal": {
      title: "NBR & Poliüretan Keçeler / Yağ Keçeleri",
      desc: "Döner ve doğrusal hidrolik millerde yüksek aşınma, yırtılma ve ekstrüzyon direnci sunan NBR ve döküm poliüretan keçeler.",
      mat: "PU · FKM · NBR",
    },
    "wheel-roller": {
      title: "Tekerlek ve Merdane Kaplama",
      desc: "Ağır yük, forklift ve konveyör hatları için metal göbekli döküm poliüretan tekerlekler ile yüksek aşınma dirençli kauçuk kaplı merdaneler.",
      mat: "PU · NBR · EPDM + Çelik / Al",
    },
    "rubber-metal": {
      title: "Kauçuk-Metal Bağlı Burç ve Parçalar",
      desc: "Yüksek yapışma dayanımlı vulkanizasyon ile çelik veya alüminyum çekirdeğe bağlı kompozit burç ve bağlantı parçaları.",
      mat: "NBR · PU · NR + Çelik / Al",
    },
    "extrusion": {
      title: "Ekstrüzyon Profilleri ve Fitiller",
      desc: "Kabin, kapak, gemi ve endüstriyel muhafazalar için özel kesitli sürekli ekstrüzyon profilleri.",
      mat: "EPDM · CR · VMQ",
    },
    "cable-grommet": {
      title: "Kablo Geçit Lastikleri & Kelepçeleri",
      desc: "Elektrik panoları, makina gövdeleri ve araç tesisatları için IP sızdırmaz kademeli, çok delikli kablo geçit lastikleri ve kauçuk kablo kelepçeleri.",
      mat: "EPDM · NBR · CR · VMQ",
    },
    "machined-assembly": {
      title: "Talaşlı İmalat ve Özel Metal-Elastomer Grupları",
      desc: "CNC işleme ve kauçuk kaplamayı tek süreçte birleştiren montaja hazır mühendislik alt grupları.",
      mat: "Özel Çelik / Al · Elastomer",
    },
  },
  en: {
    "oring": {
      title: "Valve Gaskets, O-Rings & Seals",
      desc: "Precision-molded Viton (FKM), Silicone (VMQ), EPDM, and NBR valve gaskets and seals for hydraulic, pneumatic, and process lines.",
      mat: "FKM · VMQ · EPDM · NBR",
    },
    "vibration": {
      title: "Anti-Vibration & Conical Mounts",
      desc: "Dynamic axial and radial load-damping cylindrical and conical mounts for heavy machinery, generators, and industrial frames.",
      mat: "NR · CR · SBR",
    },
    "diaphragm": {
      title: "Silicone & Rubber Diaphragms",
      desc: "Custom-molded silicone and rubber diaphragms delivering high flexibility and tight sealing for regulators, pumps, and industrial valves.",
      mat: "VMQ · EPDM · NBR",
    },
    "coupling": {
      title: "Pin, Barrel & Star Couplings",
      desc: "Wear-resistant pin, barrel, and spider flexible coupling inserts protecting torque transmission in pumps, compressors, and heavy drives.",
      mat: "NBR · PU · NR",
    },
    "oil-seal": {
      title: "NBR & Polyurethane Oil Seals",
      desc: "High-wear, tear- and extrusion-resistant NBR and cast polyurethane sealing elements for rotary and reciprocating hydraulic shafts.",
      mat: "PU · FKM · NBR",
    },
    "wheel-roller": {
      title: "PU Wheels & Rubber-Coated Rollers",
      desc: "Heavy-duty cast polyurethane load wheels with metal hubs and wear-resistant rubber-coated industrial rollers for conveyor and handling lines.",
      mat: "PU · NBR · EPDM + Steel / Al",
    },
    "rubber-metal": {
      title: "Rubber-to-Metal Bonded Components",
      desc: "High-adhesion vulcanized assemblies bonded to precision-machined steel or aluminum inserts.",
      mat: "NBR · PU · NR + Steel / Al",
    },
    "extrusion": {
      title: "Extruded Profiles & Sealing Strips",
      desc: "Continuous custom-section profiles for enclosures, marine hatches, cabins, and industrial doors.",
      mat: "EPDM · CR · VMQ",
    },
    "cable-grommet": {
      title: "Cable Grommets & Rubber Clamps",
      desc: "Stepped membrane grommets, multi-hole cable entry seals, and heavy-duty rubber cable clamps providing tight IP protection for panels and machinery.",
      mat: "EPDM · NBR · CR · VMQ",
    },
    "machined-assembly": {
      title: "Machined Metal-Elastomer Assemblies",
      desc: "Ready-to-install sub-assemblies combining in-house CNC metal machining and elastomer overmolding.",
      mat: "Custom Steel / Al · Elastomer",
    },
  },
  de: {
    "oring": {
      title: "Ventildichtungen, O-Ringe & Dichtelemente",
      desc: "Präzisionsdichtungen aus Viton (FKM), Silikon (VMQ), EPDM und NBR für Hydraulik-, Pneumatik- und Prozessanlagen.",
      mat: "FKM · VMQ · EPDM · NBR",
    },
    "vibration": {
      title: "Schwingungs- & Konuslager",
      desc: "Dynamische Schwingungs-, Stoß- und Konuslager für Schwermaschinen, Aggregate und Fahrzeugrahmen.",
      mat: "NR · CR · SBR",
    },
    "diaphragm": {
      title: "Silikon- & Gummimembranen",
      desc: "Kundenspezifisch geformte Silikon- und Gummimembranen mit hoher Flexibilität und Dichtheit für Regler, Pumpen und Industrieventile.",
      mat: "VMQ · EPDM · NBR",
    },
    "coupling": {
      title: "Bolzen-, Fass- & Sternkupplungen",
      desc: "Verschleißfeste Bolzen-, Fass- und Sternkupplungselemente zur sicheren Drehmomentübertragung in Pumpen und Antrieben.",
      mat: "NBR · PU · NR",
    },
    "oil-seal": {
      title: "NBR- & Polyurethan-Wellendichtringe",
      desc: "Hochverschleißfeste NBR- und Polyurethan-Dicht- sowie Abstreifelemente für rotierende und lineare Hydraulikwellen.",
      mat: "PU · FKM · NBR",
    },
    "wheel-roller": {
      title: "PU-Räder & Gummiwalzen-Beschichtung",
      desc: "Hochbelastbare Polyurethanräder mit Metallkern sowie verschleißfeste gummibeschichtete Industriewalzen für Förder- und Schwerlastanlagen.",
      mat: "PU · NBR · EPDM + Stahl / Al",
    },
    "rubber-metal": {
      title: "Gummi-Metall-Verbundteile",
      desc: "Hochfeste Vulkanisationsverbindungen auf präzisionsgefertigten Stahl- oder Aluminiumkernen.",
      mat: "NBR · PU · NR + Stahl / Al",
    },
    "extrusion": {
      title: "Extrusionsprofile & Dichtbänder",
      desc: "Kundenspezifische Endlosprofile für Kabinen, Luken, Schaltschränke und Industriegehäuse.",
      mat: "EPDM · CR · VMQ",
    },
    "cable-grommet": {
      title: "Kabeldurchführungen & Gummischellen",
      desc: "Stufen- und Mehrfach-Kabeldurchführungen sowie robuste Gummikabelschellen für zuverlässigen IP-Schutz in Schaltschränken und Maschinen.",
      mat: "EPDM · NBR · CR · VMQ",
    },
    "machined-assembly": {
      title: "CNC-Metall-Elastomer-Baugruppen",
      desc: "Einbaufertige Baugruppen aus eigener CNC-Metallbearbeitung und Elastomer-Umspritzung.",
      mat: "Sonderstahl / Al · Elastomer",
    },
  },
};

/** Kataloğun sonundaki "Özel Proje & Tersine Mühendislik" kartı */
export const CUSTOM_PROJECT: Record<Locale, { title: string; desc: string }> = {
  tr: {
    title: "Özel Proje & Tersine Mühendislik",
    desc: "Katalogda olmayan parçalar için mevcut numunenizden CMM taramasıyla kalıp tasarımı, ilk parça onayı ve seri imalat.",
  },
  en: {
    title: "Custom Projects & Reverse Eng.",
    desc: "CMM scanning from your physical sample, steel mold design, first-article inspection, and repeatable series production.",
  },
  de: {
    title: "Sonderprojekte & Reverse Eng.",
    desc: "CMM-Vermessung Ihres Musters, Stahlformkonstruktion, Erstmusterprüfung und wiederholbare Serienfertigung.",
  },
};

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);
