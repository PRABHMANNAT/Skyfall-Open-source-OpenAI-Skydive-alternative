const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { readFileSync } = require("node:fs");
const { createRequire } = require("node:module");
const path = require("node:path");
const { compileFunction } = require("node:vm");
const { Presence, entries, beside } = require("../app/presence");

const tr = (text) => text;
const ids = (state) =>
  entries({
    tr,
    keys: ["Ctrl", "Space"],
    updates: true,
    settings: true,
    listening: false,
    ...state,
  })
    .filter((item) => !item.line)
    .map((item) => item.id);

test("the menu offers what makes sense now, and always a way out", () => {
  assert.deepEqual(ids(), ["show", "listen", "settings", "updates", "quit"]);
  // Stop comes first while something happens, and once.
  assert.deepEqual(ids({ busy: true }), [
    "stop",
    "show",
    "settings",
    "updates",
    "quit",
  ]);
  assert.deepEqual(ids({ listening: true }).slice(0, 2), ["show", "stop"]);
  // Without voice there's nothing to start. A fix leads.
  assert.deepEqual(
    ids({ listening: undefined, fix: { id: "mic", label: "Turn on" } }),
    ["mic", "show", "settings", "updates", "quit"],
  );
  assert.deepEqual(
    ids({ listening: undefined, updates: false, settings: false }),
    ["show", "quit"],
  );
});

test("the menu page can only pick something it was offered", () => {
  const chosen = [];
  const menu = {
    state: () => ({ tr, keys: [] }),
    choose: (id) => chosen.push(id),
  };
  for (const id of ["listen", "stop", "constructor", "quit"])
    Presence.prototype.pick.call(menu, id);
  assert.deepEqual(chosen, ["quit"]);
});

test("the menu opens next to its icon and stays on that screen", () => {
  const size = { width: 250, height: 300 };
  const screen = (x, workY, workHeight) => () => ({
    bounds: { x, y: 0, width: 1440, height: 900 },
    workArea: { x, y: workY, width: 1440, height: workHeight },
  });
  // Under the menu bar on a Mac, also in the corner of a second display.
  assert.deepEqual(
    beside({ x: 700, y: 0, width: 30, height: 24 }, size, screen(0, 25, 875)),
    { x: 590, y: 30, ...size },
  );
  assert.equal(
    beside(
      { x: 2850, y: 0, width: 30, height: 24 },
      size,
      screen(1440, 25, 875),
    ).x,
    2880 - 250 - 10,
  );
  // Above the taskbar on Windows.
  const above = beside(
    { x: 1300, y: 860, width: 24, height: 40 },
    size,
    screen(0, 0, 852),
  );
  assert(above.y + size.height <= 852 - 10);
});
test("the Windows taskbar uses the Playground icon and lets the app quit", () => {
  const app = new EventEmitter();
  app.getAppPath = () => path.resolve(__dirname, "..");
  app.setUserTasks = (tasks) => (app.tasks = tasks);
  const windows = [];
  const electron = {
    app,
    ipcMain: new EventEmitter(),
    BrowserWindow: class extends EventEmitter {
      constructor(options) {
        super();
        this.options = options;
        windows.push(this);
      }
      setAppDetails(details) {
        this.details = details;
      }
      setOpacity() {}
      minimize() {}
      isDestroyed = () => false;
    },
  };
  const file = require.resolve("../app/presence");
  const load = createRequire(file);
  const module = { exports: {} };
  compileFunction(
    readFileSync(file, "utf8"),
    ["require", "module", "process", "__dirname"],
    { filename: file },
  )(
    (name) => (name === "electron" ? electron : load(name)),
    module,
    { platform: "win32", execPath: "Playground Skyfall.exe" },
    path.dirname(file),
  );
  const chosen = [];
  const presence = new module.exports.Presence({
    state: () => ({}),
    choose: (id) => chosen.push(id),
    open() {},
    tr,
  });
  presence.taskbar(true);
  presence.tasks();
  const icon = path.join(app.getAppPath(), "assets", "playground.ico");
  assert.equal(windows[0].details?.appIconPath, icon);
  assert.equal(windows[0].details.appId, "app.playground.skyfall.dev");
  const { build } = require("../package.json");
  assert.equal(path.resolve(app.getAppPath(), build.win.icon), icon);
  const { IconFile } = require("resedit").Data;
  const sizes = IconFile.from(readFileSync(icon)).icons.map(
    ({ width }) => width || 256,
  );
  for (const size of [16, 32, 48, 256]) assert(sizes.includes(size));
  assert.equal(
    windows[0].options.icon,
    path.join(app.getAppPath(), "assets", "icon.png"),
  );
  assert(app.tasks.every((task) => task.iconPath === icon));
  app.isPackaged = true;
  presence.tasks();
  assert(app.tasks.every((task) => task.iconPath === "Playground Skyfall.exe"));
  const close = () => {
    let stayed = false;
    windows[0].emit("close", { preventDefault: () => (stayed = true) });
    return stayed;
  };
  // “Close window” in the taskbar means Quit.
  assert.equal(close(), true);
  assert.deepEqual(chosen, ["quit"]);
  // Quitting closes every window, and this one must not refuse.
  app.emit("before-quit");
  assert.equal(close(), false);
  assert.deepEqual(chosen, ["quit"]);
});
