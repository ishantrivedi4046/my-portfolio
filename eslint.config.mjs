import { defineConfig, globalIgnores } from "eslint/config";
import NEXT_VITALS from "eslint-config-next/core-web-vitals";
import NEXT_TYPESCRIPT from "eslint-config-next/typescript";

// Next.js 16 runs lint separately from builds; retain its full React/TypeScript rules.
const ESLINT_CONFIG = defineConfig([
  ...NEXT_VITALS,
  ...NEXT_TYPESCRIPT,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "graphify-out/**"]),
]);

export default ESLINT_CONFIG;
