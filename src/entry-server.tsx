import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";
import { blogPosts } from "./lib/blog";

// Páginas que se generan como HTML y se incluyen en el sitemap.
// Al agregar una ruta en App.tsx, agrégala también aquí.
export const pages: Array<{ path: string; lastmod?: string }> = [
  { path: "/" },
  { path: "/medicina-tradicional-china" },
  { path: "/medicina-funcional" },
  { path: "/primera-consulta" },
  { path: "/blog", lastmod: blogPosts[0]?.publishDate },
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastmod: post.modifiedDate ?? post.publishDate,
  })),
  { path: "/terminos-condiciones" },
];

export function render(url: string) {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { title, meta, link, script } = context.helmet!;
  return { html, head: [title, meta, link, script].map(String).filter(Boolean).join("\n") };
}
