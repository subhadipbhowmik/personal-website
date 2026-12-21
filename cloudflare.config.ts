import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  accountId: "458b344f2de37e5db37da6238c96263a",
  worker: defineWorker({
    ...cache,
    name: "shubhadip-portfolio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-20",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["shubhadipbhowmik.in", "www.shubhadipbhowmik.in"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.05 },
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: "20d20b86-e55a-4f32-b726-19636581650d",
        name: "personal-portfolio-db",
      }),
      MEDIA_BUCKET: bindings.r2({
        name: "personal-portfolio-media",
      }),
    },
  }),
});
