const test = require("node:test");
const assert = require("node:assert/strict");
const { configure } = require("../scripts/phonebox");
const button = { id: "playground-skyfall", cmd: "test.exe" };
function fixture(shortcuts, version = "2") {
  const writes = [];
  const request = async (url, options) => {
    assert.equal(url, "http://127.0.0.1:8765/api/settings");
    assert.equal(options.redirect, "error");
    if (!options.method)
      return Response.json(
        { shortcuts, pages: [1] },
        { headers: { "X-Config-Version": version } },
      );
    assert.equal(options.headers["X-Config-Version"], version);
    writes.push(JSON.parse(options.body));
    return Response.json({});
  };
  return { request, writes };
}
test("PhoneBox updates only the matching launcher and supports switching back", async () => {
  for (const [mode, args] of [
    ["toggle", "--phonebox-toggle"],
    ["listen", "--phonebox"],
  ]) {
    const { request, writes } = fixture([{ id: "other" }, button]);
    await configure("test.exe", mode, request);
    assert.deepEqual(writes, [
      { shortcuts: [{ id: "other" }, { ...button, args }], pages: [1] },
    ]);
  }
});
test("PhoneBox avoids stale writes, unrelated commands and ambiguous IDs", async () => {
  for (const [items, v] of [
    [[button], ""],
    [[button, button]],
    [[{ ...button, cmd: "other.exe" }]],
    [[{ ...button, args: "custom" }]],
    [[]],
  ]) {
    const { request, writes } = fixture(items, v);
    await assert.rejects(configure("test.exe", "toggle", request));
    assert.deepEqual(writes, []);
  }
});
