// Read short 16 kHz mono PCM samples without invoking a media player.
function pcm(wav) {
  const tag = (i) => wav.toString("latin1", i, i + 4);
  if (
    tag(0) !== "RIFF" ||
    tag(8) !== "WAVE" ||
    wav.readUInt32LE(4) + 8 !== wav.length
  )
    throw Error("Invalid WAV container");
  let format = false,
    data;
  for (let i = 12; i + 8 <= wav.length;) {
    const size = wav.readUInt32LE(i + 4),
      offset = i + 8;
    if (offset + size > wav.length) throw Error("Truncated WAV chunk");
    if (tag(i) === "fmt ") {
      if (
        format ||
        size < 16 ||
        wav.readUInt16LE(offset) !== 1 ||
        wav.readUInt16LE(offset + 2) !== 1 ||
        wav.readUInt32LE(offset + 4) !== 16000 ||
        wav.readUInt16LE(offset + 14) !== 16
      )
        throw Error("Expected 16 kHz mono PCM16");
      format = true;
    }
    if (tag(i) === "data") {
      if (data || !size || size % 2 || size > 32000 * 15)
        throw Error("Expected one sample up to 15 seconds");
      data = wav.subarray(offset, offset + size);
    }
    i = offset + size + (size % 2);
  }
  if (!format || !data) throw Error("Missing WAV format or data");
  return data;
}
const { Speech } = require("../app/speech");
const { local } = require("../app/commands");
const { setTimeout: wait } = require("node:timers/promises");
// Deliver the same 20 ms blocks as the microphone, without running any action.
async function replay(
  sample,
  recognize,
  { volume, now = () => performance.now(), sleep = wait } = {},
) {
  let calls = 0,
    submitted;
  const speech = new Speech(
    () => {},
    (url, pending) => {
      submitted = speech
        .transcript(url, new AbortController().signal, pending)
        .then(
          (text) => ({ text }),
          (error) => ({ error }),
        );
    },
    null,
    16000,
  );
  speech.useLocalTranscription(
    async (...args) => {
      calls++;
      return recognize(...args);
    },
    () => {},
    (text) => !!local(text),
  );
  speech.useCommandTiming();
  const bytes = Buffer.concat([
    Buffer.alloc(16000),
    sample,
    Buffer.alloc(36800),
  ]);
  if (volume !== undefined) mix(bytes, volume);
  const start = now();
  try {
    for (let i = 0; i + 640 <= bytes.length && !submitted; i += 640) {
      speech.push(bytes.subarray(i, i + 640));
      await sleep(Math.max(0, start + i / 32 + 20 - now()));
    }
    if (!submitted) return { calls, text: "", ms: null };
    const { text, error } = await submitted;
    if (error) throw error;
    return {
      calls,
      text,
      ms: Math.round(now() - start - 500 - sample.length / 32),
    };
  } finally {
    speech.reset();
  }
}
// A fixed noise floor makes level sweeps reproducible across runs.
function mix(bytes, volume) {
  let seed = 177;
  for (let i = 0; i < bytes.length; i += 2) {
    seed = (seed * 16807) % 2147483647;
    const value = Math.round(
      bytes.readInt16LE(i) * volume + (seed / 2147483647 - 0.5) * 86,
    );
    bytes.writeInt16LE(Math.min(32767, Math.max(-32768, value)), i);
  }
}
function summary(results) {
  const times = results
    .map((r) => r.ms)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  const middle = Math.floor(times.length / 2);
  return {
    samples: results.length,
    exact: results.filter((r) => r.match).length,
    decodes: results.reduce((n, r) => n + r.calls, 0),
    medianMs: !times.length
      ? null
      : times.length % 2
        ? times[middle]
        : (times[middle - 1] + times[middle]) / 2,
  };
}
module.exports = { pcm, replay, mix, summary };

async function main(directory, folder) {
  const fs = require("node:fs"),
    path = require("node:path");
  const { WhisperServer } = require("../app/whisper");
  const { transcribe, usePackagedWhisper } = require("../app/local-services");
  if (!directory || !folder)
    throw Error("Usage: npm run bench:voice -- <WAV folder> <Whisper folder>");
  const files = fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.wav$/i.test(entry.name));
  if (!files.length) throw Error("No WAV samples found");
  const server = new WhisperServer(path.resolve(folder));
  if (!server.available()) throw Error("Incomplete Whisper folder");
  usePackagedWhisper(server);
  const results = [];
  try {
    await server.start();
    for (const volume of [0.055, 0.5]) {
      for (const [index, { name }] of files.entries()) {
        const file = path.join(directory, name);
        if (fs.statSync(file).size > 1048576)
          throw Error("WAV files must fit in 1 MiB");
        const sample = pcm(fs.readFileSync(file));
        const { calls, text, ms } = await replay(
          sample,
          (url, signal) => transcribe(url, fetch, signal, "en"),
          { volume },
        );
        const match =
          text?.trim().toLowerCase() === name.slice(0, -4).trim().toLowerCase();
        const row = { sample: index + 1, volume, calls, ms, match };
        results.push(row);
        console.log(JSON.stringify(row));
      }
    }
    console.log(JSON.stringify(summary(results)));
  } finally {
    server.close();
  }
}
if (require.main === module)
  main(...process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
