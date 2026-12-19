const assert = require("node:assert/strict");
const test = require("node:test");
const { quickReply } = require("../app/quick-reply");
const now = new Date(2026, 1, 3, 15, 8);
test("time questions use the local clock only for exact requests", () => {
  assert.match(quickReply("Hey Skyfall, what time is it?", { now }), /3:08/);
  for (const text of [
    "What time is it in London?",
    "What time is it on the screen",
    "type time now",
    "What time is it and open chrome",
  ])
    assert.equal(quickReply(text), undefined);
});
