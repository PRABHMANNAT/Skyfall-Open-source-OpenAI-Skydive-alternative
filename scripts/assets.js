const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");
const { IconFile, RawIconItem } = require("resedit").Data;

const mark = fs
  .readFileSync("assets/playground-logo-white.png")
  .toString("base64");
function icon(size) {
  // Center the supplied mark, whose visible center is (271, 240) in 512px.
  // Give it more space on small taskbar and tray tiles.
  const width = size <= 48 ? 584 : 548;
  const x = 256 - (271 * width) / 512;
  const y = 256 - (240 * width) / 512;
  const svg = new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${size}" height="${size}" viewBox="0 0 512 512">
      <defs>
        <linearGradient id="glass" x2=".4" y2="1">
          <stop stop-color="#434343"/>
          <stop offset="1" stop-color="#111"/>
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="506" height="506" rx="130" fill="url(#glass)" stroke="#777" stroke-width="5"/>
      <image x="${x}" y="${y}" width="${width}" height="${width}" xlink:href="data:image/png;base64,${mark}"/>
    </svg>`,
  );
  return svg.render().asPng();
}
fs.writeFileSync("assets/icon.png", icon(1024));
fs.writeFileSync("assets/tray.png", icon(36));
fs.writeFileSync("docs/icon.png", icon(128));

// The Windows shell needs a real file outside Electron's app archive.
const windows = new IconFile();
for (const size of [16, 20, 24, 32, 40, 48, 64, 128, 256]) {
  windows.icons.push({ data: new RawIconItem(icon(size), size, size, 32) });
}
fs.writeFileSync("assets/playground.ico", Buffer.from(windows.generate()));
