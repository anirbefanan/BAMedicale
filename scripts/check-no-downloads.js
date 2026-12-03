// BA Medicale is read-on-web only: no document files, download links or source-file fields may be published.
const fs = require("node:fs"), path = require("node:path"), { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: root, maxBuffer: 64 * 1024 * 1024 }).toString().split("\0").filter((file) => file && fs.existsSync(path.join(root, file)));
const documents = /\.(pdf|pptx?|ppsx?|docx?|xlsx?|odt|odp|zip|rar|7z|epub)$/i;
const errors = tracked.filter((file) => documents.test(file)).map((file) => `${file}: document files must not be committed`);
for (const file of tracked) {
  if (!/\.(html|js)$/i.test(file) || /^(scripts|docs|admin|node_modules|jumi)\//.test(file)) continue;
  const text = fs.readFileSync(path.join(root, file), "utf8");
  if (/href=["'][^"']*\.(pdf|pptx?|docx?|xlsx?|zip|epub)([?#][^"']*)?["']/i.test(text)) errors.push(`${file}: links to a document file`);
  if (/<a\b[^>]*\sdownload(\s|=|>)/i.test(text)) errors.push(`${file}: contains a download link`);
  if (/<video\b(?![^>]*controlslist="nodownload")[^>]*\scontrols\b/i.test(text)) errors.push(`${file}: video controls must set controlslist="nodownload"`);
}
if (/\b(sourcePdf|sourceFile|downloadFile|downloadFormat|downloadable)"?\s*:/.test(fs.readFileSync(path.join(root, "content.js"), "utf8"))) errors.push("content.js: source-file and download fields are not allowed");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("no downloads: ok");
