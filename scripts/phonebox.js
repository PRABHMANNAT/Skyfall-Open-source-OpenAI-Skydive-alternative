// Update only the registered Skyfall button. Never log the dashboard settings.
const fs = require("node:fs");
const path = require("node:path");
const url = "http://127.0.0.1:8765/api/settings";
const id = "playground-skyfall";
async function configure(exe, mode, request = fetch) {
  if (!["toggle", "listen"].includes(mode))
    throw Error("Choose toggle or listen.");
  const args = mode === "toggle" ? "--phonebox-toggle" : "--phonebox";
  const options = { redirect: "error", signal: AbortSignal.timeout(8000) };
  const response = await request(url, options);
  if (!response.ok) throw Error("Open PhoneBox and check its local port.");
  const version = response.headers.get("X-Config-Version");
  if (!version) throw Error("PhoneBox did not return a settings version.");
  const settings = await response.json();
  const found = settings.shortcuts.filter((s) => s.id === id);
  if (
    found.length !== 1 ||
    found[0].cmd !== exe ||
    !["", "--phonebox", "--phonebox-toggle"].includes(found[0].args ?? "")
  )
    throw Error(
      "Expected one registered Playground Skyfall shortcut pointing at this build.",
    );
  if (found[0].args === args) return "Already configured";
  found[0].args = args;
  const result = await request(url, {
    ...options,
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Config-Version": version,
    },
    body: JSON.stringify(settings),
  });
  if (!result.ok)
    throw Error("Settings were not saved. Refresh PhoneBox and retry.");
  return "Saved " + args;
}
if (require.main === module) {
  const exe = path.resolve(
    __dirname,
    "../dist/win-unpacked/Playground Skyfall.exe",
  );
  if (!fs.existsSync(exe)) throw Error("Build the Windows app first.");
  configure(exe, process.argv[2])
    .then(console.log)
    .catch((e) => {
      console.error(e.message);
      process.exitCode = 1;
    });
}
module.exports = { configure };
