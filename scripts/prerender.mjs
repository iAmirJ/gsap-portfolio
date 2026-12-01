import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { paths, render, siteOrigin } from "../.vite/prerender/render.js";

const template = await readFile("dist/index.html", "utf8");
const robotsMeta = '<meta name="robots" content="noindex,follow">';
function googleVerificationToken(input = "") {
  const value = input.trim();
  if (!value) return "";

  // Search Console supplies a complete HTML tag when the owner clicks Copy.
  let token = value;
  if (/^<meta\s/i.test(value) && /\sname\s*=\s*["']google-site-verification["']/i.test(value)) {
    token = value.match(/\scontent\s*=\s*["']([^"']+)["']/i)?.[1] ?? "";
  } else {
    token = value.replace(/^google-site-verification\s*=\s*/i, "");
  }
  token = token.trim().replace(/^([\x22\x27])(.*)\1$/, "$2").trim();
  if (/^[A-Za-z0-9_-]+$/.test(token)) return token;

  console.warn("Skipping Google verification: paste the Search Console HTML tag or its content token into GOOGLE_SITE_VERIFICATION.");
  return "";
}

const verification = googleVerificationToken(process.env.GOOGLE_SITE_VERIFICATION);
for (const path of paths) {
  const document = render(path);
  const head = document.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  const body = document.match(/<body>([\s\S]*?)<\/body>/)?.[1];
  if (!head || !body?.includes("<h1")) throw new Error("Incomplete HTML for " + path);
  const verify = path === "/" && verification ? '<meta name="google-site-verification" content="' + verification + '">' : "";
  const html = template.replace("</head>", () => head + verify + "</head>")
    .replace('<div id="root"></div>', () => body);
  const file = join("dist", path === "/" ? "index.html" : path + ".html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

await writeFile("dist/template.html", template.replace("</head>", robotsMeta + "</head>"));
await writeFile("dist/404.html", '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + robotsMeta + '<title>Page not found | Aamir Javed</title><main><h1>Page not found</h1><a href="/">Return to Aamir Javed’s portfolio</a></main></html>');
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  paths.map(path => "  <url><loc>" + siteOrigin + path + "</loc></url>").join("\n") + "\n</urlset>\n");
console.log("Generated " + paths.length + " portfolio pages and sitemap for " + siteOrigin);
