import { Resvg } from "@resvg/resvg-js";
import { resolve } from "node:path";

const WIDTH = 1200;
const HEIGHT = 630;
const PAD = 72;
// IBM Plex Mono: every character is 0.6em wide.
const CHAR = 0.6;

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text: string, max: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const next = `${lines[lines.length - 1]} ${word}`.trim();
    if (next.length <= max) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  return lines;
}

/** Link-preview card in the site's terminal style. */
export function renderCard(title: string, path: string) {
  let size = 72;
  let lines = wrap(title, Math.floor((WIDTH - PAD * 2) / (size * CHAR)));
  while (lines.length > 4 || lines.some((l) => l.length * size * CHAR > WIDTH - PAD * 2)) {
    size -= 4;
    lines = wrap(title, Math.floor((WIDTH - PAD * 2) / (size * CHAR)));
  }
  const lineHeight = size * 1.16;
  const top = 205 + size * 0.75;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" font-family="IBM Plex Mono">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#0f140f"/>
  <rect x="1" y="1" width="${WIDTH - 2}" height="86" fill="#141a14"/>
  <path d="M0 87.5H${WIDTH}" stroke="#333c33"/>
  <rect x="0.5" y="0.5" width="${WIDTH - 1}" height="${HEIGHT - 1}" fill="none" stroke="#333c33"/>
  <text x="${PAD}" y="54" font-size="26" fill="#e6e9e3">murod.me</text>
  <circle cx="${WIDTH - PAD - 8}" cy="45" r="8" fill="#86d993"/>
  <text x="${PAD}" y="168" font-size="26" fill="#6f9674">$ cat ${escape(path)}</text>
  ${lines
    .map(
      (line, i) =>
        `<text x="${PAD}" y="${top + i * lineHeight}" font-size="${size}" font-weight="500" letter-spacing="${-size * 0.02}" fill="#e6e9e3">${escape(line)}</text>`,
    )
    .join("\n  ")}
  <text x="${PAD}" y="${HEIGHT - 52}" font-size="26" fill="#a2a89f">Murod Mirzaliev</text>
</svg>`;

  return new Resvg(svg, {
    font: {
      fontFiles: ["Regular", "Medium"].map((w) => resolve(`src/lib/og/IBMPlexMono-${w}.ttf`)),
      loadSystemFonts: false,
      defaultFontFamily: "IBM Plex Mono",
    },
  })
    .render()
    .asPng();
}
