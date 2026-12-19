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
