import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "style-mix",
    compatibilityDate: "2026-09-30",
    domains: ["tasteux.com"],
    observability: { enabled: true },
    // 页面和资源仍由静态资源直接返回；只有工作台计数和搭配排行这两个地址进 Worker（src/worker.js）。
    entrypoint: "./src/worker.js",
    assets: { runWorkerFirst: ["/api/*", "/stats", "/stats/"] },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ name: "tasteux-stats" }),
      // 定制询单表单经 /api/brief 发邮件到 Email Routing 里验证过的收件地址。
      SEB: bindings.sendEmail({ destinationAddress: "miaiuy549@gmail.com" }),
    },
  },
});
