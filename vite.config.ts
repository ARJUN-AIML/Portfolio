import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { blaVitePlugin } from "bla-agents/bundler";
import fs from "node:fs";
import path from "node:path";

const SUB_PAGES = [
  {
    route: "projects",
    title: "Projects — Arjun S | AI Engineer",
    description:
      "Explore AI engineering and full-stack projects by Arjun S: YOLO-Vision-X, AnswerFlow, Medical Chat-Bot with LangChain, SCE Student Portal, RCMS, and Ascend.",
    canonical: "https://arjun.dev/projects",
  },
  {
    route: "experience",
    title: "Experience & Education — Arjun S | arjun.dev",
    description:
      "Internships at Shyvora Technologies, Retech Solutions, and Rackzon Tech alongside B.E. CSE (AI & ML) education, certifications, and 250+ LeetCode achievements.",
    canonical: "https://arjun.dev/experience",
  },
  {
    route: "resume",
    title: "Resume — Arjun S | AI Engineer",
    description:
      "Read-only resume view and DOCX/PDF download for Arjun S, AI Engineer specializing in RAG systems, OpenVINO edge vision, and full-stack platforms.",
    canonical: "https://arjun.dev/resume",
  },
  {
    route: "contact",
    title: "Contact — Arjun S | arjun.dev",
    description:
      "Get in touch with Arjun S (arjunselvaraj0107@gmail.com, +91 6382658949) for AI engineering internships, RAG/CV builds, and full-stack collaborations.",
    canonical: "https://arjun.dev/contact",
  },
];

function staticRoutePagesPlugin(): Plugin {
  return {
    name: "static-route-pages",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const indexHtmlPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");
      for (const page of SUB_PAGES) {
        let html = baseHtml
          .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="description" content="${page.description}" />`
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
            `<link rel="canonical" href="${page.canonical}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
            `<meta property="og:title" content="${page.title}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
            `<meta property="og:description" content="${page.description}" />`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
            `<meta property="og:url" content="${page.canonical}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="twitter:title" content="${page.title}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="twitter:description" content="${page.description}" />`
          );

        const outDir = path.join(distDir, page.route);
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    blaVitePlugin({
      intensity: "balanced",
      seed: "arjun-dev-portfolio-2026",
      include: /^assets\/index-.*\.js$/,
      honeySourceMap: false,
    }),
    staticRoutePagesPlugin(),
  ],
  build: {
    sourcemap: false,
    minify: "esbuild",
    target: "es2020",
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "vendor-icons";
          }
        },
      },
    },
  },
});
