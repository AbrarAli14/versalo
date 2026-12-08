import { readFile, writeFile } from "node:fs/promises";
const htmlFile = new URL("./index.html", import.meta.url);
const arg = process.argv[2];
if (!arg) throw Error("Usage: node set-site-url.mjs https://example.com/path/");
const url = new URL(arg);
if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
  throw Error("Use a public HTTPS page URL without authentication, query, or fragment.");
}
if (!url.pathname.endsWith("/")) url.pathname += "/";
const image = new URL("versalo-social.png", url);
let page = await readFile(htmlFile, "utf8");
page = page.replace(/(<link rel="canonical" href=")[^"]+(">)/, `$1${url.href}$2`)
  .replace(/(<meta property="og:image" content=")[^"]+(">)/, `$1${image.href}$2`);
await writeFile(htmlFile, page);
console.log("Canonical:", url.href, "\nSocial image:", image.href);
