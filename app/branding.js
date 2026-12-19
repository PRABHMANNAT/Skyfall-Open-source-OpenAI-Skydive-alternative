const path = require("node:path");

const icon = path.join(__dirname, "../assets/icon.png");
const developmentId = "app.playground.skyfall.dev";
// Explorer cannot load icon files inside app.asar. The installed executable
// embeds the same ICO that a source launch reads directly from the project.
function shellIcon(app, executable) {
  return app.isPackaged
    ? executable
    : path.join(__dirname, "../assets/playground.ico");
}
module.exports = { icon, developmentId, shellIcon };
