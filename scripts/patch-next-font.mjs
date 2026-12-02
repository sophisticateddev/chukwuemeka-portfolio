// Google Fonts sometimes answers with extensionless font links (https://fonts.gstatic.com/l/font?kit=...).
// next/font in Next 14 reads the file type from the link's extension, so those links crash the build with
// "Cannot read properties of null (reading '1')". Next 15+ falls back to woff2; this applies the same fallback
// to the installed Next 14. It runs after every install and does nothing once applied or if Next changes.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = "node_modules/next/dist/compiled/@next/font/dist/google/loader.js";
const before = "const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const after =
  "const ext = (/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl.split(/[?#]/, 1)[0]) || [, 'woff2'])[1];";

if (!existsSync(file)) process.exit(0);
const source = readFileSync(file, "utf8");
if (source.includes(after)) process.exit(0);
if (!source.includes(before)) {
  console.warn("patch-next-font: next/font loader has changed; patch not applied (newer Next has its own fix).");
  process.exit(0);
}
writeFileSync(file, source.replace(before, after));
console.log("patch-next-font: extensionless Google Fonts links now fall back to woff2.");
