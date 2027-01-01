import { defineConfig } from "void/config";
import { website } from "./routing";

export default defineConfig({
  routing: {
    typedRoutes: true,
  },
  worker: {
    compatibility_date: "2026-03-24",
  },
  cloudflare: {
    ...website.cloudflare,
    workers_dev: false,
    preview_urls: false,
  },
});
