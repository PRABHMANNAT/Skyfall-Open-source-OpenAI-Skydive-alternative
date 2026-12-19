const test = require("node:test"),
  assert = require("node:assert/strict");
const { wave } = require("../app/speech");
const { pcm } = require("../scripts/bench-voice");
const clip = (rate = 16000, n = 640) =>
  Buffer.from(wave(Buffer.alloc(n, 23), rate).split(",")[1], "base64");
test("the voice benchmark accepts PCM and skips padded metadata", () => {
  const wav = clip();
  const extra = Buffer.concat([
    wav.subarray(0, 36),
    Buffer.from([74, 85, 78, 75, 1, 0, 0, 0, 55, 0]),
    wav.subarray(36),
  ]);
  extra.writeUInt32LE(extra.length - 8, 4);
  assert.deepEqual(pcm(extra), Buffer.alloc(640, 23));
});
test("invalid rates, stereo, empty and truncated samples fail before replay", () => {
  const stereo = clip();
  stereo.writeUInt16LE(2, 22);
  for (const input of [
    clip(24000),
    stereo,
    clip(16000, 0),
    clip().subarray(0, 200),
    clip(16000, 641),
    clip(16000, 500000),
  ])
    assert.throws(() => pcm(input));
});

test("offline replay feeds timed frames, skips silence and never performs a command", async () => {
  const { replay } = require("../scripts/bench-voice");
  let clock = 0;
  const timing = {
    now: () => clock,
    sleep: async (ms) => {
      clock += ms;
    },
  };
  assert.deepEqual(await replay(Buffer.alloc(16000), assert.fail, timing), {
    calls: 0,
    text: "",
    ms: null,
  });
  const result = await replay(
    Buffer.alloc(16000, 15),
    async () => "Open Chrome",
    timing,
  );
  assert.equal(result.calls, 1);
  assert.equal(result.text, "Open Chrome");
  assert(result.ms >= 260 && result.ms < 900);
});

test("a quiet sweep uses identical background noise every run", () => {
  const { mix } = require("../scripts/bench-voice");
  const a = Buffer.alloc(640),
    b = Buffer.from(a);
  mix(a, 0.055);
  mix(b, 0.5);
  assert.deepEqual(a, b);
  assert(a.some((v) => v !== 0));
});
test("report missing speech in accuracy without counting it as instant recognition", () => {
  const { summary } = require("../scripts/bench-voice");
  const miss = { ms: null, match: false, calls: 0 };
  assert.deepEqual(
    summary([
      { calls: 1, match: true, ms: 491 },
      miss,
      { calls: 2, match: false, ms: 327 },
    ]),
    { samples: 3, exact: 1, decodes: 3, medianMs: 409 },
  );
  assert.equal(summary([miss]).medianMs, null);
});
