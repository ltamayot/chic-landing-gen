import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import type { Plugin } from "vite";
import { parse } from "yaml";

const MODULE_ID = "virtual:blog-posts";
const RESOLVED_ID = "\0" + MODULE_ID;
const REQUIRED = ["title", "description", "category", "author", "image", "publishDate"];

function readPost(file: string) {
  const slug = path.basename(file, ".md");
  const fail = (reason: string): never => {
    throw new Error(`content/blog/${slug}.md: ${reason}`);
  };

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail("el nombre solo puede tener minúsculas sin tildes, números y guiones");
  }

  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(fs.readFileSync(file, "utf8"));
  if (!match) return fail("falta el encabezado entre líneas ---");

  const data = parse(match[1]);
  for (const field of REQUIRED) {
    if (typeof data?.[field] !== "string" || !data[field].trim()) fail(`falta el campo "${field}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}/.test(data.publishDate) || Number.isNaN(Date.parse(data.publishDate))) {
    fail('"publishDate" debe tener el formato AAAA-MM-DD');
  }
  if (data.image.startsWith("/") && !fs.existsSync(path.join("public", data.image))) {
    fail(`no existe la imagen public${data.image}`);
  }
  if (!match[2].trim()) fail("el artículo está vacío");

  return {
    excerpt: data.description,
    seoTitle: data.title,
    keywords: [],
    faqs: [],
    featured: false,
    ...data,
    slug,
    content: marked.parse(match[2], { async: false }),
  };
}

/** Expone los artículos de content/blog/*.md, del más reciente al más antiguo. */
export default function blogPosts(): Plugin {
  const dir = path.resolve("content/blog");

  return {
    name: "blog-posts",
    resolveId: (id) => (id === MODULE_ID ? RESOLVED_ID : undefined),
    load(id) {
      if (id !== RESOLVED_ID) return;
      const posts = fs
        .readdirSync(dir)
        .filter((name) => name.endsWith(".md"))
        .map((name) => readPost(path.join(dir, name)))
        .sort((a, b) => Date.parse(b.publishDate) - Date.parse(a.publishDate));
      return `export default ${JSON.stringify(posts)}`;
    },
    configureServer(server) {
      server.watcher.add(dir);
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(dir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}
