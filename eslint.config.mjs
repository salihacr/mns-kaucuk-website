import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: ["node_modules/**", ".next/**", ".next-dev/**", "out/**", "next-env.d.ts", "email-imza/**", "public/assets/vendor/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Statik dışa aktarım (output: "export") next/image optimizasyonu kullanamaz; düz <img> bilinçli tercih.
      "@next/next/no-img-element": "off",
    },
  },
];

export default config;
