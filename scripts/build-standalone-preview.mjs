#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

function usage() {
  console.error("Usage: node build_html_preview.mjs --dist <dir> --out <file.html> [--index <file>] [--ref <sha>]");
}
const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const key = process.argv[i];
  if (!key.startsWith("--") || !process.argv[i + 1]) {
    usage();
    process.exit(2);
  }
  args[key.slice(2)] = process.argv[++i];
}
if (!args.dist || !args.out) {
  usage();
  process.exit(2);
}

const distDir = path.resolve(args.dist);
const indexFile = path.resolve(args.index || path.join(distDir, "index.html"));
const outputFile = path.resolve(args.out);
const ref = args.ref || "unspecified";
const warnings = [];

function inside(root, target) {
  const relative = path.relative(root, target);
  return relative !== "" && !relative.startsWith(".." + path.sep) && relative !== ".." && !path.isAbsolute(relative);
}
function readLocal(root, fromFile, url) {
  const clean = url.split(/[?#]/, 1)[0];
  if (!clean || clean.startsWith("/") || /^[a-z][a-z0-9+.-]*:/i.test(clean)) {
    throw new Error("Expected a local relative path, got: " + url);
  }
  const target = path.resolve(path.dirname(fromFile), decodeURIComponent(clean));
  if (!inside(root, target) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    throw new Error("Missing or out-of-dist asset: " + url + " (from " + path.relative(root, fromFile) + ")");
  }
  return target;
}
function mime(file) {
  const ext = path.extname(file).toLowerCase();
  return ({
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf"
  })[ext] || "application/octet-stream";
}
function dataUrl(file) {
  return "data:" + mime(file) + ";base64," + fs.readFileSync(file).toString("base64");
}
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
function moduleId(file) {
  return "__aventyrsbordet_preview__/" + path.relative(distDir, file).split(path.sep).join("/");
}
function resolveModule(fromFile, specifier) {
  if (!specifier.startsWith("./") && !specifier.startsWith("../")) {
    throw new Error("Unsupported non-local module import: " + specifier + " in " + path.relative(distDir, fromFile));
  }
  if (/[?#]/.test(specifier)) {
    throw new Error("Import query/hash must be resolved before preview: " + specifier);
  }
  const target = path.resolve(path.dirname(fromFile), decodeURIComponent(specifier));
  if (!inside(distDir, target) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    throw new Error("Unresolved module import: " + specifier + " in " + path.relative(distDir, fromFile));
  }
  return target;
}
function rewriteImports(file, source) {
  const replace = (_match, prefix, quote, specifier) => {
    const target = resolveModule(file, specifier);
    return prefix + quote + moduleId(target) + quote;
  };
  source = source.replace(/(\bfrom\s*)(["'])(\.{1,2}\/[^"']+)\2/g, replace);
  source = source.replace(/(\bimport\s*)(["'])(\.{1,2}\/[^"']+)\2/g, replace);
  source = source.replace(/(\bimport\s*\(\s*)(["'])(\.{1,2}\/[^"']+)\2(\s*\))/g,
    (_match, prefix, quote, specifier, suffix) => {
      const target = resolveModule(file, specifier);
      return prefix + quote + moduleId(target) + quote + suffix;
    });
  const leftovers = [...source.matchAll(/\bfrom\s*(["'])(\.{1,2}\/[^"']+)\1|\bimport\s*(["'])(\.{1,2}\/[^"']+)\3/g)];
  if (leftovers.length) throw new Error("Some local imports could not be rewritten in " + path.relative(distDir, file));
  return source;
}
function inlineCss(file, seen = new Set()) {
  if (seen.has(file)) throw new Error("Cyclic CSS @import: " + path.relative(distDir, file));
  seen.add(file);
  let css = fs.readFileSync(file, "utf8");
  css = css.replace(/@import\s+(?:url\(\s*)?(['"])(.*?)\1\s*\)?\s*;/gi, (_whole, _quote, url) => {
    if (/^(?:https?:|\/\/)/i.test(url)) {
      if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(url)) {
        warnings.push("Removed external font import; browser fallback fonts will be used.");
        return "";
      }
      throw new Error("External stylesheet import cannot be embedded: " + url);
    }
    const imported = readLocal(distDir, file, url);
    return inlineCss(imported, seen);
  });
  css = css.replace(/@import\s+(?:url\(\s*)?([^'"\s][^)\s;]*?)\s*\)?\s*;/gi, (_whole, url) => {
    if (/^(?:https?:|\/\/)/i.test(url)) {
      throw new Error("Unquoted external stylesheet import cannot be embedded: " + url);
    }
    const imported = readLocal(distDir, file, url);
    return inlineCss(imported, seen);
  });
  css = css.replace(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)"']+))\s*\)/gi, (whole, doubleQuoted, singleQuoted, unquoted) => {
    const url = doubleQuoted || singleQuoted || unquoted.trim();
    if (/^(?:data:|#)/i.test(url)) return whole;
    if (/^(?:https?:|\/\/)/i.test(url)) throw new Error("External CSS asset cannot be embedded: " + url);
    const asset = readLocal(distDir, file, url);
    return "url('" + dataUrl(asset) + "')";
  });
  seen.delete(file);
  return css;
}
function attr(tag, name) {
  const match = tag.match(new RegExp("\\b" + name + "\\s*=\\s*([\\\"'])(.*?)\\1", "i"));
  return match && match[2];
}
if (!fs.existsSync(indexFile)) throw new Error("Missing index.html: " + indexFile);
if (!inside(distDir, indexFile)) throw new Error("index.html must be inside dist: " + indexFile);

const jsFiles = walk(distDir).filter(file => /\.(?:js|mjs)$/.test(file)).sort();
if (!jsFiles.length) throw new Error("No JavaScript modules found under " + distDir);
const importMap = { imports: {} };
for (const file of jsFiles) {
  const source = rewriteImports(file, fs.readFileSync(file, "utf8"));
  importMap.imports[moduleId(file)] = "data:text/javascript;base64," + Buffer.from(source, "utf8").toString("base64");
}

let html = fs.readFileSync(indexFile, "utf8");
let entryCount = 0;
html=html.replace(/<img\b[^>]*>/gi,tag=>{const src=attr(tag,'src');return src&& !/^(?:data:|https?:|\/\/)/i.test(src)?tag.replace(src,dataUrl(readLocal(distDir,indexFile,src))):tag;});
html = html.replace(/<link\b[^>]*>/gi, tag => {
  const rel = attr(tag, "rel")?.toLowerCase();
  const href = attr(tag, "href");
  if (rel === "stylesheet") {
    if (!href) throw new Error("Stylesheet link has no href: " + tag);
    if (/^(?:https?:|\/\/)/i.test(href)) throw new Error("External stylesheet is not self-contained: " + href);
    const file = readLocal(distDir, indexFile, href);
    const css = inlineCss(file).replace(/<\/style/gi, "<\\/style");
    const media = attr(tag, "media");
    return "<style" + (media ? " media=\"" + media + "\"" : "") + ">" + css + "</style>";
  }
  if (rel === "icon" && href && !/^(?:data:|https?:|\/\/)/i.test(href)) {
    return tag.replace(href, dataUrl(readLocal(distDir, indexFile, href)));
  }
  if (href && /^(?:https?:|\/\/)/i.test(href) && ["preconnect", "dns-prefetch"].includes(rel)) return "";
  return tag;
});
html = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script\s*>/gi, (whole, attributes) => {
  const src = attr("<script " + attributes + ">", "src");
  const type = attr("<script " + attributes + ">", "type")?.toLowerCase();
  if (!src) return whole;
  if (/^(?:https?:|\/\/)/i.test(src)) throw new Error("External script is not self-contained: " + src);
  if (type !== "module") {
    const source=fs.readFileSync(readLocal(distDir,indexFile,src),"utf8");
    return "<script>"+source.replace(/<\/script/gi,"<\\/script")+"</script>";
  }
  const entry = readLocal(distDir, indexFile, src);
  if (!importMap.imports[moduleId(entry)]) throw new Error("Entry module is not present in the module map: " + src);
  entryCount++;
  return "<script type=\"importmap\">" + JSON.stringify(importMap) + "</script>\n" +
    "<script type=\"module\">import " + JSON.stringify(moduleId(entry)) + ";</script>";
});
if (entryCount !== 1) throw new Error("Expected exactly one module entrypoint, found " + entryCount);
html = html.replace(/<head\b[^>]*>/i, match => match + "\n<!-- Standalone preview source ref: " + ref.replace(/--/g, "") + " -->");

if (!html.includes("data:text/javascript;base64,")) throw new Error("No embedded JavaScript modules found");
if (/<script\b[^>]*\bsrc\s*=/i.test(html)) throw new Error("Preview still contains an external script src");
if (/<link\b[^>]*rel=["']stylesheet["'][^>]*>/i.test(html)) throw new Error("Preview still contains a stylesheet link");

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, html, "utf8");
const check = fs.readFileSync(outputFile, "utf8");
const mapMatch = check.match(/<script type="importmap">([\s\S]*?)<\/script>/);
if (!mapMatch) throw new Error("Generated preview has no import map");
const parsed = JSON.parse(mapMatch[1]);
if (!Object.keys(parsed.imports).some(id => id.endsWith("/app.js"))) throw new Error("Generated preview has no app.js module");
for (const value of Object.values(parsed.imports)) {
  if (!value.startsWith("data:text/javascript;base64,")) throw new Error("A module was not embedded as data");
}
console.log(JSON.stringify({ output: outputFile, bytes: Buffer.byteLength(check), modules: Object.keys(parsed.imports).length, ref, warnings }));
