const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");

const mark = fs
  .readFileSync("assets/playground-logo-white.png")
  .toString("base64");
for (const [file, size] of [
  ["assets/icon.png", 1024],
  ["assets/tray.png", 36],
  ["docs/icon.png", 128],
]) {
  const svg = new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${size}" height="${size}" viewBox="0 0 512 512">
      <defs>
        <linearGradient id="glass" x2=".4" y2="1">
          <stop stop-color="#434343"/>
          <stop offset="1" stop-color="#111"/>
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="506" height="506" rx="130" fill="url(#glass)" stroke="#777" stroke-width="5"/>
      <image x="-16" y="16" width="512" height="512" xlink:href="data:image/png;base64,${mark}"/>
    </svg>`,
  );
  fs.writeFileSync(file, svg.render().asPng());
}
