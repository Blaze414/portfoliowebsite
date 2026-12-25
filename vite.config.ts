import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { caseStudies } from "./src/data/caseStudies";

/** Gives each case study its own HTML file, so direct links load and link previews show its own title and text. */
const caseStudyPages = (): Plugin => ({
  name: "case-study-pages",
  apply: "build",
  writeBundle({ dir }) {
    const index = fs.readFileSync(path.join(dir!, "index.html"), "utf8");
    for (const { slug, project, description } of caseStudies) {
      let html = index;
      const swap = (from: string, to: string) => {
        if (!html.includes(from)) throw new Error(`case-study-pages: index.html no longer contains ${from}`);
        html = html.replaceAll(from, to);
      };
      swap("Al Zadid Yusuf — Software Engineer", `${project} case study — Al Zadid Yusuf`);
      swap(
        "Software engineer open to roles worldwide, building web and mobile apps, IoT systems, and native software for consoles and phones.",
        description
      );
      swap('vercel.app/"', `vercel.app/work/${slug}"`);
      fs.mkdirSync(path.join(dir!, "work", slug), { recursive: true });
      fs.writeFileSync(path.join(dir!, "work", slug, "index.html"), html);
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
  plugins: [react(), caseStudyPages(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
