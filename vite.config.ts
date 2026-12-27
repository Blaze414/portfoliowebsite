import { build, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { componentTagger } from "lovable-tagger";
import { caseStudies } from "./src/data/caseStudies";

/**
 * Puts each page's content in its HTML, so it shows before the script loads. Case studies get their own file,
 * so direct links load and link previews show their own title and text. Vercel serves 404.html for unknown addresses.
 */
const staticPages = (): Plugin => ({
  name: "static-pages",
  apply: (_, { command, isSsrBuild }) => command === "build" && !isSsrBuild,
  async writeBundle({ dir }) {
    const outDir = path.resolve(__dirname, "node_modules/.static-pages");
    await build({ logLevel: "warn", ssr: { noExternal: true }, build: { ssr: "src/entry-server.tsx", outDir, emptyOutDir: true, copyPublicDir: false } });
    const { render } = await import(pathToFileURL(path.join(outDir, "entry-server.js")).href);

    const index = fs.readFileSync(path.join(dir!, "index.html"), "utf8");
    const root = '<div id="root"></div>';
    if (!index.includes(root)) throw new Error("static-pages: index.html has no empty root element");
    const fill = (html: string, url: string) => html.replace(root, () => `<div id="root">${render(url)}</div>`);

    fs.writeFileSync(path.join(dir!, "404.html"), index);
    fs.writeFileSync(path.join(dir!, "index.html"), fill(index, "/"));
    for (const { slug, project, description } of caseStudies) {
      let html = index;
      const swap = (from: string, to: string) => {
        if (!html.includes(from)) throw new Error(`static-pages: index.html no longer contains ${from}`);
        html = html.replaceAll(from, to);
      };
      swap("Al Zadid Yusuf — Software Engineer", `${project} case study — Al Zadid Yusuf`);
      swap(
        "Software engineer open to roles worldwide, building web and mobile apps, IoT systems, and native software for consoles and phones.",
        description
      );
      // The page transition waits for the screenshot it grows into.
      swap("</head>", '  <link rel="expect" href="#main" blocking="render" />\n  </head>');
      swap('vercel.app/"', `vercel.app/work/${slug}"`);
      fs.mkdirSync(path.join(dir!, "work", slug), { recursive: true });
      fs.writeFileSync(path.join(dir!, "work", slug, "index.html"), fill(html, `/work/${slug}`));
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), staticPages(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
