const test = require("node:test");
const assert = require("node:assert/strict");
const { local, navigation } = require("../app/commands");
const win = (text) => local(text, "en", "win32");
function phrases(rows) {
  for (const [text, result] of rows) {
    assert.deepEqual(win(text), result, text);
    for (const extra of [
      "don't " + text,
      text + " then close the tab",
      text + " if possible",
    ])
      assert.equal(win(extra), undefined, extra);
  }
}
const open = (text) => ({ action: "open", text });
const press = (text) => ({ action: "press", text });
test("launch and start only accept listed application and folder names", () => {
  phrases([
    ["Launch Calculator", open("calculator")],
    ["Start Google Chrome", open("chrome")],
    ["launch my Downloads folder", open("downloads")],
  ]);
  for (const invalid of [
    "start cmd",
    "launch https://example.com",
    "start C:/temp",
    "start my backup",
  ])
    assert.equal(win(invalid), undefined);
});

test("split application names from speech map to the same Windows targets", () => {
  phrases([
    ["open note pad", open("notepad")],
    ["launch Whats App", open("whatsapp")],
    ["Open V S Code", open("vscode")],
    ["Open Windows Explorer", open("files")],
    ["Open Google Chrome browser", open("chrome")],
  ]);
  assert.equal(local("open Whats App", "en", "linux"), undefined);
});

test("sentence breaks after the assistant name preserve negations and command boundaries", () => {
  phrases([
    ["Hey Skyfall. Would you please open Chrome?", open("chrome")],
    ["Playground Skyfall! Open my documents", open("documents")],
  ]);
  assert.equal(win("Skyfall. Would you not open Chrome"), undefined);
});

test("spoken tab numbers and ordinals select bounded tab shortcuts", () => {
  phrases([
    ["go to tab two", press("primary+2")],
    ["switch to the third tab", press("primary+3")],
    ["tab number eight", press("primary+8")],
  ]);
  assert.equal(win("tab ten"), undefined);
  assert.equal(win("second tab from the right"), undefined);
});

test("scroll distance can come before the direction", () => {
  phrases([
    ["Scroll a little down", { action: "scroll", dy: 200 }],
    ["Scroll slightly up", { action: "scroll", dy: -200 }],
  ]);
});

test("page edge phrases keep platform-specific keys", () => {
  phrases([
    ["jump to the top of this page", press("ctrl+home")],
    ["go to bottom", press("ctrl+end")],
  ]);
  assert.deepEqual(local("scroll to top", "en", "darwin"), press("primary+up"));
});

test("a clipped final s can only show or hide numbers, never pick a target", () => {
  const { numberCommand } = require("../app/controls/numbers");
  assert.equal(numberCommand("show number"), "show");
  assert.equal(numberCommand("hide number labels"), "hide");
  assert.equal(numberCommand("show number 2"), undefined);
  assert.equal(numberCommand("click number"), 0);
});

test("an app suffix can be part of an alias without changing folder rules", () => {
  assert.deepEqual(win("open what s app"), open("whatsapp"));
  assert.equal(win("open downloads app"), undefined);
  assert.equal(win("launch Whats App folder"), undefined);
});

test("common browser phrases take the local path", () => {
  phrases([
    ["create a new tab", press("primary+t")],
    ["go to the address bar", press("primary+l")],
    ["find in page", press("primary+f")],
  ]);
});

test("page boundary commands stay local while other modified keys keep review", () => {
  assert(navigation(win("scroll to bottom")));
  assert(navigation(local("scroll to top", "en", "darwin")));
  for (const chord of ["shift+up", "ctrl+delete", "enter", "primary+shift+t"])
    assert(!navigation(press(chord)));
});
