// Render only the isolated Playground Skyfall windows. Never capture the user's desktop.
const {
  app,
  BrowserWindow,
  shell,
  session,
  systemPreferences,
} = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "skyfall-gallery-"));
app.setPath("userData", dir);
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_, __, reply) =>
    reply(false),
  );
});
app.setVersion(require("../package.json").version);
app.getPreferredSystemLanguages = () => ["en-US"];
for (const name of [
  "OPENAI_API_KEY",
  "AI_GATEWAY_API_KEY",
  "SKYFALL_CUSTOM_API_KEY",
  "SKYFALL_CUSTOM_BASE_URL",
  "OPENROUTER_API_KEY",
  "DEEPSEEK_API_KEY",
  "TRUSTEDROUTER_API_KEY",
  "GEMINI_API_KEY",
  "HYPRLAND_INSTANCE_SIGNATURE",
  "SKYFALL_MODEL",
])
  delete process.env[name];
const output =
  process.argv[2] || path.resolve(__dirname, "../docs/screenshots");
fs.mkdirSync(output, { recursive: true });
// Deterministic sample provider metadata. No real key, login, prompt or audio.
require("../app/codex").Server = class {
  async account() {
    return true;
  }
  async request() {
    return {
      data: [
        {
          model: "gpt-6.3-astra",
          serviceTiers: [{ id: "priority", name: "Fast" }],
          inputModalities: ["image", "audio"],
          isDefault: true,
        },
        {
          model: "gpt-6.1-terra",
          serviceTiers: [],
          inputModalities: ["image"],
        },
      ],
    };
  }
  close() {}
};
require("../app/login").Login.prototype.status = () => ({
  available: true,
  enabled: false,
  error: "",
});
// Keep the sample shortcut and storage readings independent of this computer.
require("../app/hotkey").Hotkey.prototype.start = async function () {
  this.current = process.platform === "darwin" ? "Alt+Space" : "Control+Space";
  return this.current;
};
const { OnDevice } = require("../app/on-device");
const localState = OnDevice.prototype.state;
OnDevice.prototype.state = function () {
  return { ...localState.call(this), memory: 16, storage: 128 };
};
// Show sample permissions without prompting or opening external pages.
shell.openExternal = async () => {};
if (process.platform === "darwin") {
  systemPreferences.getMediaAccessStatus = () => "granted";
  systemPreferences.isTrustedAccessibilityClient = () => true;
}
fs.writeFileSync(
  path.join(dir, "preferences.json"),
  JSON.stringify({
    onboarded: true,
    autoListen: false,
    provider: "chatgpt",
    models: { chatgpt: "gpt-6.1-terra" },
    model: "gpt-6.1-terra",
    reviewMode: "matters",
    localVoice: true,
  }),
);
// Do not take keyboard or pointer input while photographing sample windows.
app.on("browser-window-created", (_, win) => {
  if (win.webContents.isOffscreen()) return;
  win.setIgnoreMouseEvents(true);
  win.setFocusable(false);
  win.setOpacity(0);
  win.webContents.setBackgroundThrottling(false);
});
require("../app/main");
app
  .whenReady()
  .then(async () => {
    await wait(950);
    const find = (name) =>
      BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().endsWith(`/${name}.html`),
      );
    async function shot(name, page, code) {
      const win = find(page);
      await win.webContents.executeJavaScript(code + ";0", true);
      await wait(1600);
      const area = await win.webContents.executeJavaScript(
        "(() => { const main = document.querySelector('main'); return {x: main.offsetLeft, y: main.offsetTop, width: main.offsetWidth, height: main.offsetHeight}; })()",
      );
      if (name.startsWith("settings-")) {
        const current = await win.webContents.executeJavaScript("page");
        if (area.height <= 34 || name !== "settings-" + current)
          throw Error("Settings changed during capture: " + name);
      }
      const png = await win.webContents.capturePage(area);
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    const components = new BrowserWindow({
      width: 860,
      height: 740,
      useContentSize: true,
      show: false,
      webPreferences: { offscreen: true, sandbox: true },
    });
    await components.loadFile(
      path.resolve(__dirname, "../design/components.html"),
    );
    await wait(500);
    const height = await components.webContents.executeJavaScript(
      "Math.ceil(document.querySelector('main').getBoundingClientRect().bottom) + 36",
    );
    const sheet = await components.webContents.capturePage({
      x: 0,
      y: 0,
      width: 860,
      height,
    });
    if (sheet.isEmpty()) throw Error("Empty component sheet");
    fs.writeFileSync(path.join(output, "components.png"), sheet.toPNG());
    components.destroy();
    // Switching to another application must not close the sample settings.
    await find("bar").webContents.executeJavaScript(
      'window.removeEventListener("blur", leaveSettings)',
    );
    await shot("bar", "bar", "over = false; refresh(); input.blur()");
    await shot(
      "bar-typing",
      "bar",
      'input.value="Where did I go over budget?";refresh();input.blur()',
    );
    // Render voice and task states without starting an actual capture.
    await shot(
      "bar-listening",
      "bar",
      'input.value="";show("listening");wave.set(0.44)',
    );
    await shot("bar-working", "bar", 'show("working","Reading your budget")');
    await shot("bar-paused", "bar", 'show("paused","Paused for you")');
    await shot(
      "bar-recording",
      "bar",
      'show("recording","Recording, 0:04 of 0:10")',
    );
    await shot("bar-done", "bar", 'show("done","Saved to Downloads")');
    await find("bar").webContents.executeJavaScript('show("idle")');
    await shot(
      "bar-reply",
      "bar",
      'input.value="";finish({kind:"reply",text:"You’re over in two places:\\n- **Groceries** by 142\\n- **Eating out** by 141\\n\\nThe rest is on track."});input.blur()',
    );
    for (const page of [
      "main",
      "ai",
      "models",
      "switch",
      "voice",
      "language",
      "ask",
      "access",
      "shortcut",
      "more",
      "commands",
      "instructions",
      "updates",
    ])
      await shot("settings-" + page, "bar", `openSettings("${page}")`);
    await find("bar").webContents.executeJavaScript(
      'closeSettings();sky.invoke("openSetup","welcome");0',
    );
    await wait(1200);
    for (const step of [
      "welcome",
      "mic",
      "ai",
      "local",
      "key",
      "server",
      "access",
      "shortcut",
      "ready",
    ])
      await shot("setup-" + step, "setup", `go("${step}")`);
    app.exit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
