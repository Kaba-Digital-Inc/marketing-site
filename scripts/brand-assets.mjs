// Generate the website's original vector-based social image and PNG favicon.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#111315"/>
<g transform="translate(55 45) scale(1.35)"><path fill="#f0f2f6" d="m16 2 11 4-11 4L5 6l11-4Zm0 10 11 4-11 4-11-4 11-4Zm0 10 11 4-11 4-11-4 11-4Z"/></g>
<g fill="#f0f2f6" font-family="Arial, sans-serif"><text x="117" y="80" font-size="31">Kaba Digital Inc.</text><text x="55" y="270" font-size="98" letter-spacing="-6">Build what</text><text x="55" y="375" font-size="98" letter-spacing="-6">comes next.</text><text x="60" y="470" font-size="27">Independent AI venture studio.</text><text x="60" y="512" font-size="27">Our own apps. New ventures with founders.</text></g>
<g fill="#111315" stroke="#a9c2ff" stroke-width="2"><path d="m815 345 140-80 140 80-140 80z"/><path d="m815 290 140-80 140 80-140 80z"/><path d="m815 235 140-80 140 80-140 80z"/><path d="m815 180 140-80 140 80-140 80z"/></g>
<text x="60" y="585" fill="#b2bdcc" font-family="Arial, sans-serif" font-size="20">Toronto · kabadigitalinc.com</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og.png");
await sharp(await readFile("public/favicon.svg"))
  .resize(128, 128)
  .png()
  .toFile("public/favicon.png");
console.log("Generated og.png (1200×630) and favicon.png (128×128)");
