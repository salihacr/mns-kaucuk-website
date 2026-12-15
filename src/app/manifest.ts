import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/assetPath";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MNS Kauçuk ve Makina",
    short_name: "MNS Kauçuk",
    start_url: withBasePath("/tr/"),
    display: "browser",
    background_color: "#17191C",
    theme_color: "#17191C",
    icons: [
      { src: withBasePath("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: withBasePath("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
