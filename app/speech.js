// The renderer sends 20 ms mono PCM16 blocks at the provider’s native rate.
function wave(data, rate = 24000) {
  const h = Buffer.alloc(44);
  h.write("RIFF");
  h.writeUInt32LE(data.length + 36, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24);
  h.writeUInt32LE(rate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(data.length, 40);
  return "data:audio/wav;base64," + Buffer.concat([h, data]).toString("base64");
}
function level(data) {
  let power = 0;
  for (let i = 0; i < data.length; i += 2) power += data.readInt16LE(i) ** 2;
  return Math.sqrt(power / (data.length / 2));
}
function isLoud(data) {
  return level(data) > 380;
}
function noTranscript(client) {
  // Clear any provisional words so they don't look like an accepted command.
  client.partial?.("");
  if (client.missed) return client.missed();
  const message = "Whisper didn’t recognize a command. Try again or type it.";
  client.done(client.tr?.(message) ?? message);
}
// Scale an isolated command, never the input used for activity detection
// or approval. A hard gain limit leaves near-silence near silent.
function commandPcm(data) {
  let peak = 0;
  for (let i = 0; i < data.length; i += 2)
    peak = Math.max(peak, Math.abs(data.readInt16LE(i)));
  if (peak < 256 || peak >= 12000) return data;
  const gain = Math.min(6, 12000 / peak);
  const output = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 2)
    output.writeInt16LE(Math.round(data.readInt16LE(i) * gain), i);
  return output;
}
// How long somebody can think in the middle of a sentence, in 20 ms blocks.
// Only local speech can wait this long, because it knows the words by then and
// doesn't keep a finished command waiting.
const thinkingBlocks = 45;
class Speech {
  constructor(start, submit, prepare, rate = 24000) {
    this.rate = rate;
    // The shortest pause that can end a request.
    this.previewBlocks = 15;
    this.earlyBlocks = 6;
    this.pauseBlocks = 18;
    this.prepare = prepare;
    this.start = start;
    this.submit = submit;
    this.reset();
  }
  // `complete` says whether these words are a whole built-in command. It must
  // not act on them.
  useLocalTranscription(recognize, onPartial, complete = () => false) {
    this.pauseBlocks = 13;
    this.recognize = recognize;
    this.onPartial = onPartial;
    this.complete = complete;
  }
  // The bundled server decodes one clip at a time. Previewing just the
  // first syllable holds up the real command even after we cancel the fetch.
  useCommandTiming() {
    if (!this.recognize) return;
    this.commandAudio = true;
    this.previewBlocks = 70;
    this.earlyBlocks = 11;
  }
  clip() {
    const pcm = Buffer.concat(this.parts);
    if (!this.commandAudio) return wave(pcm, this.rate);
    // Preserve the last consonant on short words at the decoder boundary.
    const padding = Buffer.alloc(Math.round(this.rate * 0.16) * 2);
    return wave(Buffer.concat([commandPcm(pcm), padding]), this.rate);
  }
  discardTranscript() {
    this.pending?.controller.abort();
    this.pending = null;
  }
  discardPartial() {
    this.partialRequest?.controller.abort();
    this.partialRequest = null;
  }
  startPartial() {
    if (!this.onPartial || this.parts.length < 12 || this.parts.length > 150)
      return;
    const controller = new AbortController();
    const request = { controller };
    this.partialRequest = request;
    this.recognize(this.clip(), controller.signal)
      .then((text) => {
        if (this.partialRequest === request && text && text.trim())
          this.onPartial(text.trim());
      })
      .catch(() => {})
      .finally(() => {
        if (this.partialRequest === request) this.partialRequest = null;
      });
  }
  async transcript(audio, signal, pending) {
    if (pending) {
      const text = await pending.result;
      signal.throwIfAborted();
      const { error, last } = pending;
      // A timed-out clip already used the full Whisper budget. Other failures
      // get one more try.
      if (error && (last || error.cause?.name === "TimeoutError")) throw error;
      if (text || last || (this.commandAudio && !error)) return text;
    }
    return this.recognize(audio, signal);
  }
  // Turn what was said so far into text, on this computer only.
  hear(last) {
    const controller = new AbortController();
    const pending = { controller, last };
    this.pending = pending;
    if (this.commandAudio) pending.clip = this.clip();
    pending.result = this.recognize(
      pending.clip ?? this.clip(),
      controller.signal,
    )
      .then(
        (text) => (pending.text = text),
        (error) => (pending.error = error),
      )
      .then(() => {
        pending.settled = true;
        if (this.pending === pending) this.decide();
        return pending.text;
      });
  }
  // The shortest pause is over. A whole command ends the request. Anything
  // else gives the speaker time to go on.
  decide() {
    if (this.quiet < this.pauseBlocks || this.loud) return;
    const { pending } = this;
    if (!pending) return this.hear(true);
    if (!pending.settled || pending.stale) return;
    const { text, error, last } = pending;
    if (text) {
      if (this.complete(text)) this.end(true);
    } else if (
      last ||
      (this.commandAudio && !error) ||
      error?.cause?.name === "TimeoutError"
    )
      this.end();
    else this.hear(true);
  }
  end(command) {
    if (this.pending?.stale) this.discardTranscript();
    // The submitted turn now owns cancellation of the local request.
    const { pending } = this;
    this.pending = null;
    // The settled decoder has already consumed the same speech. Only silence followed.
    const audio =
      pending?.settled && !pending.error && pending.clip
        ? pending.clip
        : this.clip();
    this.reset();
    // The bar leaves the picture only now. Until here it shows that Playground Skyfall is
    // still listening, with Stop in reach.
    if (!command) this.prepare?.();
    this.submit(audio, pending);
  }
  reset() {
    this.discardTranscript();
    this.discardPartial();
    this.partialBlocks = 0;
    this.attempts = 0;
    this.parts = [];
    this.loud = 0;
    this.recentVoice = 0;
    this.voicedBlocks = 0;
    this.quiet = 0;
    this.active = false;
    this.floor = 150;
  }
  push(bytes) {
    const data = Buffer.from(bytes);
    if (data.length !== this.rate / 25) return;
    // Only lower the threshold after quiet input on the local command path.
    // Direct audio and spoken approvals retain their original threshold.
    const rms = level(data);
    const threshold = this.recognize
      ? Math.max(145, Math.min(380, this.floor * 3))
      : 380;
    const loud = rms > threshold;
    if (!this.active && !loud) this.floor += (rms - this.floor) * 0.12;
    this.parts.push(data);
    if (!this.active) {
      // A soft first word can finish before the louder app name opens the gate.
      // Keep up to 800 ms in memory for bundled recognition only.
      if (this.parts.length > (this.commandAudio ? 40 : 14)) this.parts.shift();
      this.loud = loud ? this.loud + 1 : 0;
      // At low volumes a consonant can fall below the gate for a frame.
      // Require more total voiced blocks than a single bump produces.
      this.voicedBlocks += Number(loud) - (this.recentVoice >>> 7);
      this.recentVoice = ((this.recentVoice << 1) | Number(loud)) & 255;
      const voiced = this.commandAudio
        ? loud && this.voicedBlocks >= 6
        : this.loud >= 4;
      if (voiced) {
        const prefix = this.parts;
        this.start();
        this.parts = prefix;
        this.active = true;
        this.partialBlocks = 0;
      }
    } else {
      this.loud = loud ? this.loud + 1 : 0;
      // Later in a pause, a short noise isn't the speaker going on. In case it
      // was a word after all, the whole clip is transcribed again at the end.
      const talking = loud && (this.quiet < this.pauseBlocks || this.loud >= 4);
      if (talking) this.discardTranscript();
      else if (loud && this.pending) this.pending.stale = true;
      if (!loud) this.discardPartial();
      if (talking && !this.partialRequest) {
        this.partialBlocks++;
        if (this.partialBlocks >= this.previewBlocks) {
          this.partialBlocks = 0;
          this.startPartial();
        }
      }
      this.quiet = talking ? 0 : this.quiet + 1;
      // Only Whisper can start early. Keep every action, screenshot and remote
      // request behind the end of speech. Limit repeat work on the local
      // server during longer dictation.
      if (
        this.recognize &&
        this.quiet === this.earlyBlocks &&
        this.parts.length <= 150 &&
        this.attempts < 2
      ) {
        this.attempts++;
        this.hear(false);
      }
      const limit = this.recognize ? thinkingBlocks : this.pauseBlocks;
      if ((!loud && this.quiet >= limit) || this.parts.length >= 1500)
        this.end();
      else if (this.recognize) this.decide();
    }
  }
}
module.exports = { Speech, commandPcm, wave, isLoud, noTranscript };
