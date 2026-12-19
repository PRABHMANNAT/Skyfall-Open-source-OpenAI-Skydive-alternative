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

test("calendar questions use today's local weekday and date", () => {
  for (const line of [
    "what day is it",
    "What's today's date?",
    "What is the date today?",
  ])
    assert.equal(quickReply(line, { now }), "Tuesday, February 3, 2026");
  assert.equal(quickReply("What day is my appointment?"), undefined);
});

test("the local command guide never executes examples", () => {
  assert.match(quickReply("What can I say?"), /Open Calculator/);
  assert.match(quickReply("Skyfall help"), /Show usage/);
  assert.equal(quickReply("what can I say about this page"), undefined);
});

test("stop listening is a whole phrase, not an instruction inside dictation", () => {
  const { stopListening } = require("../app/quick-reply");
  assert(stopListening("Skyfall, stop listening."));
  assert(!stopListening("type stop listening"));
  assert(!stopListening("do not stop listening"));
});

test("show usage reads only this app session", () => {
  assert.match(
    quickReply("Show usage."),
    /0 ChatGPT requests and 0 screen images/,
  );
  assert.match(
    quickReply("show chat gpt usage", { usage: { turns: 1, images: 3 } }),
    /1 ChatGPT request and 3 screen images/,
  );
  assert.equal(quickReply("show usage for my whole account"), undefined);
});
