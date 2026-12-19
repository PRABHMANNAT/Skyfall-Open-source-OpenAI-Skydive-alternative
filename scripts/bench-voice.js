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
module.exports = { pcm };
