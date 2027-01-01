import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { routingLint } from "@hvn-oss/routing/lint";
import { defineConfig } from "vite-plus";
import { voidPlugin } from "void";
import { voidReact } from "@void/react/plugin";
import { identity, website } from "./routing";

export default defineConfig({
  lint: {
    ...routingLint(identity),
    options: { typeAware: true, typeCheck: true },
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [
      ...cloudflare.ignorePatterns,
      "**/dist/**",
      "**/.void/**",
      "**/.wrangler/**",
      "**/.cloudflare/**",
    ],
  },
  fmt: {
    ignorePatterns: ["db/migrations/meta/**"],
  },
  plugins: [website.plugin, voidPlugin(), voidReact({ react: { compiler: true } })],
});
