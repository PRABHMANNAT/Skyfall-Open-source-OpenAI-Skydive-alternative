const test = require("node:test");
const assert = require("node:assert/strict");
const { setImmediate: tick } = require("node:timers/promises");
const { endpoint } = require("../app/local-services");
const LocalVision = require("../app/local-vision");
const { Vercel, CustomGateway } = require("../app/vercel");
const { OpenRouter } = require("../app/openrouter");
const { complete } = require("../app/complete");
const { LocalCommands } = require("../app/commands");
const { Speech } = require("../app/speech");

test("quiet local speech starts after a quiet lead-in, not on a single spike or during approvals", () => {
  for (const local of [false, true]) {
    let starts = 0;
    const s = new Speech(
      () => starts++,
      () => {},
      undefined,
      16000,
    );
    if (local) s.useLocalTranscription(async () => "");
    const feed = (level, n) => {
      const b = Buffer.alloc(640);
      for (let i = 0; i < 640; i += 2)
        b.writeInt16LE(i % 4 ? level : -level, i);
      for (let i = 0; i < n; i++) s.push(b);
    };
    feed(38, 25);
    feed(700, 1);
    feed(38, 20);
    assert.equal(starts, 0);
    feed(230, 8);
    assert.equal(starts, local ? 1 : 0);
  }
});

function setup(Client, recognize, partial) {
  const actions = [],
    signals = [],
    errors = [];
  const client = new Client(
    null,
    {
      baseUrl: "https://gateway.example.com/v1",
      partial,
      arm() {},
      cancel() {},
      status() {},
      done() {},
      error: (message) => errors.push(message),
      frame: assert.fail,
      act: async (steps, local) => {
        assert.equal(local, true);
        actions.push(...steps);
      },
    },
    async (url, options) => {
      signals.push(options.signal);
      assert.equal(url, endpoint("whisper") + "/inference");
      const text = await recognize(signals.length);
      return Response.json({ text });
    },
  );
  const input = (n, loud = false) => {
    const frame = Buffer.alloc(client.rate / 25, loud ? 20 : 0);
    for (let i = 0; i < n; i++) client.audio(frame);
  };
  input(10, true);
  return { client, input, actions, signals, errors };
}

for (const Client of [LocalVision, Vercel, CustomGateway]) {
  test(
    Client.name +
      " explains an empty Whisper result and accepts the next command",
    async () => {
      const replies = [],
        previews = [];
      const transcripts = ["open docs", "[BLANK_AUDIO]", "   ", "Scroll down."];
      const { client, input, actions, signals, errors } = setup(
        Client,
        (n) => transcripts[n - 1],
        (text) => previews.push(text),
      );
      client.done = (text) => replies.push(text);
      // Speak long enough to show a preview before the pause.
      input(12, true);
      await tick();
      assert.deepEqual(previews, ["open docs"]);
      input(12);
      await tick();
      assert.deepEqual(replies, []);
      input(1);
      await tick();
      assert.equal(signals.length, 3);
      assert.deepEqual(actions, []);
      assert.deepEqual(previews, ["open docs", ""]);
      assert.deepEqual(replies, [
        "Whisper didn’t recognize a command. Try again or type it.",
      ]);

      input(10, true);
      input(13);
      await tick();
      assert.deepEqual(previews, ["open docs", "", "Scroll down"]);
      assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
      assert.deepEqual(errors, []);
    },
  );

  test(
    Client.name + " transcribes locally during the pause and waits to act",
    async () => {
      const { input, signals, actions, errors } = setup(
        Client,
        () => "Scroll down.",
      );
      input(5);
      assert.equal(signals.length, 0);
      input(7);
      await tick();
      assert.equal(signals.length, 1);
      assert.deepEqual(actions, []);
      input(1);
      await tick();
      assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
      assert.equal(signals.length, 1);
      assert.deepEqual(errors, []);
    },
  );

  test(
    Client.name + " reports an early Whisper timeout once without retrying",
    async () => {
      const late = Promise.withResolvers();
      const { client, input, signals, actions, errors } = setup(
        Client,
        () => late.promise,
      );
      const { translate } = require("../app/i18n");
      client.tr = (key, values) => translate("zh-Hans", key, values);
      input(13);
      late.reject(new DOMException("deadline", "TimeoutError"));
      await tick();
      assert.equal(signals.length, 1);
      assert.deepEqual(actions, []);
      assert.deepEqual(errors, [
        "本地 Whisper 超过 30 秒未完成识别。请缩短指令或换用更小的 Whisper 模型。",
      ]);
    },
  );

  test(
    Client.name + " drops the first transcript when speech resumes",
    async () => {
      const { input, signals, actions, errors } = setup(Client, (n) =>
        n === 1 ? "Click." : "Scroll up.",
      );
      input(12);
      await tick();
      input(5, true);
      assert(signals[0].aborted);
      input(13);
      await tick();
      assert.deepEqual(actions, [{ action: "scroll", dy: -600 }]);
      assert.equal(signals.length, 2);
      assert.deepEqual(errors, []);
    },
  );

  test(
    Client.name + " cancels a late transcript before and after the pause",
    async () => {
      for (const quiet of [6, 13]) {
        const late = Promise.withResolvers();
        const { client, input, signals, actions, errors } = setup(
          Client,
          () => late.promise,
        );
        input(quiet);
        client.close();
        late.resolve("Click.");
        await tick();
        assert.equal(signals.length, 1);
        assert(signals[0].aborted);
        assert.deepEqual(actions, []);
        assert.deepEqual(errors, []);
      }
    },
  );
}

for (const Client of [LocalVision, Vercel, CustomGateway]) {
  const words = "Open the sample document budget final";
  test(
    Client.name + " joins a request with a pause for thought in it",
    async () => {
      const { client, input, signals, actions, errors } = setup(Client, (n) =>
        n === 1 ? "Open the sample document" : words,
      );
      const log = [],
        heard = [];
      client.cancel = () => log.push("new request");
      client.status = (text) => log.push(text);
      client.speech.prepare = () => log.push("bar hidden");
      // The built-in workflow hook sees every request before it goes anywhere.
      client.workflow = async (text) => void heard.push(text);
      // 700 ms, like somebody looking for the file name.
      input(35);
      await tick();
      assert.equal(signals.length, 1);
      assert.deepEqual(log, []);
      assert.deepEqual(heard, []);
      input(20, true);
      assert(signals[0].aborted);
      input(44);
      await tick();
      assert.deepEqual(log, []);
      input(1);
      await tick();
      assert.deepEqual(log, ["bar hidden", "Transcribing locally…"]);
      assert.deepEqual(heard, [words]);
      assert.deepEqual(actions, []);
      assert.deepEqual(errors, []);
      client.close();
    },
  );

  test(Client.name + " can be stopped during a pause", async () => {
    const { client, input, signals, actions, errors } = setup(
      Client,
      () => "Open the sample",
    );
    input(40);
    await tick();
    client.close();
    input(40);
    await tick();
    assert.equal(signals.length, 1);
    assert.deepEqual(actions, []);
    assert.deepEqual(errors, []);
  });
}

test("a command runs as soon as a slow transcript arrives", async () => {
  const late = Promise.withResolvers();
  const { input, signals, actions } = setup(LocalVision, () => late.promise);
  input(20);
  await tick();
  assert.deepEqual(actions, []);
  late.resolve("Scroll down.");
  await tick();
  assert.equal(signals.length, 1);
  assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
});

test("a slow transcript never runs a command while the speaker goes on", async () => {
  const late = Promise.withResolvers();
  const { input, actions } = setup(LocalVision, (n) =>
    n === 1 ? late.promise : "Scroll down to the map",
  );
  input(20);
  input(2, true);
  late.resolve("Scroll down.");
  await tick();
  assert.deepEqual(actions, []);
  input(10, true);
  input(20);
  await tick();
  assert.deepEqual(actions, []);
});

test("a short noise in a pause neither ends nor prolongs it", async () => {
  const { client, input, signals } = setup(LocalVision, (n) =>
    n === 1 ? "Scroll" : "Scroll up",
  );
  const heard = [];
  client.workflow = async (text) => void heard.push(text);
  input(30);
  await tick();
  input(2, true);
  input(12);
  await tick();
  assert.deepEqual(heard, []);
  input(1);
  await tick();
  // It may have been a word, so the whole clip counts.
  assert.deepEqual(heard, ["Scroll up"]);
  assert.equal(signals.length, 2);
  client.close();
});

test("only a whole command that can’t go on skips the longer wait", () => {
  const commands = new LocalCommands();
  commands.completed({ action: "scroll", dy: 600 });
  for (const text of [
    "Scroll down",
    "a little more",
    "Stop listening",
    "Open Chrome",
    "New tab",
    "go back",
    "Take a screenshot",
    "Press the left arrow key",
    "Show numbers",
    "向下滚动",
    "打开 Chrome",
  ])
    assert(complete(text, commands, "auto"), text);
  for (const text of [
    "Click",
    "Double click",
    "Click 3",
    "Type hello",
    "Type stop listening",
    "Label the",
    "Press a",
    "Press enter",
    "Press delete",
    "Record 10",
    "Open the sample document",
    "Scroll down to the map",
    "What does this",
    "",
  ])
    assert(!complete(text, commands, "auto"), text);
  // Looking at the words doesn't use up the follow-up.
  assert.deepEqual(commands.match("a little more"), {
    action: "scroll",
    dy: 200,
  });
});

test("a Simplified Whisper transcript stays local with Traditional Chinese selected", async () => {
  const { client, input, actions, errors } = setup(
    CustomGateway,
    () => "向下滚动。",
  );
  client.language = "zh-Hant";
  input(13);
  await tick();
  assert.deepEqual(errors, []);
  assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
});

test("a Chinese Chrome transcript opens locally without a frame or gateway request", async () => {
  const { client, input, signals, actions, errors } = setup(
    CustomGateway,
    () => "打开 Chrome。",
  );
  client.language = "zh-Hant";
  input(13);
  await tick();
  assert.deepEqual(errors, []);
  assert.equal(signals.length, 1);
  assert.deepEqual(actions, [{ action: "open", text: "chrome" }]);
});

test("an early timeout is discarded if the speaker resumes", async () => {
  const { input, signals, actions, errors } = setup(LocalVision, (n) => {
    if (n === 1) throw new DOMException("deadline", "TimeoutError");
    return "Scroll down.";
  });
  input(6);
  await tick();
  assert.deepEqual(errors, []);
  input(5, true);
  input(13);
  await tick();
  assert.equal(signals.length, 2);
  assert.deepEqual(errors, []);
  assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
});

test("a failed early request retries only the completed clip", async () => {
  const { input, signals, actions, errors } = setup(LocalVision, (n) => {
    if (n === 1) throw Error("transient");
    return "Scroll down.";
  });
  input(12);
  await tick();
  assert.equal(signals.length, 1);
  input(1);
  await tick();
  assert.equal(signals.length, 2);
  assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
  assert.deepEqual(errors, []);
});

test("long speech and repeated pauses bound the amount of early local work", async () => {
  for (const long of [true, false]) {
    const { input, signals, actions } = setup(LocalVision, () => "Scroll up.");
    if (long) input(150, true);
    for (let pause = 0; pause < 4; pause++) {
      input(8);
      input(4, true);
    }
    await tick();
    assert.equal(signals.length, long ? 0 : 2);
    assert(signals.every((s) => s.aborted));
    assert.deepEqual(actions, []);
    input(13);
    await tick();
    assert.equal(signals.length, long ? 1 : 3);
    assert.deepEqual(actions, [{ action: "scroll", dy: -600 }]);
  }
});

test("speech reports partial text while the user speaks", async () => {
  const { Speech } = require("../app/speech");
  const partials = [];
  const speech = new Speech(
    () => {},
    () => {},
    undefined,
    16000,
  );
  speech.useLocalTranscription(
    async () => "open discord",
    (text) => partials.push(text),
  );
  const loud = Buffer.alloc(16000 / 25, 20);
  for (let i = 0; i < 20; i++) speech.push(loud);
  await tick();
  assert.deepEqual(partials, ["open discord"]);
});

test("a remote audio provider gets no speculative request", async () => {
  const { client, input, signals, actions } = setup(OpenRouter, assert.fail);
  input(client.speech.pauseBlocks - 1);
  await tick();
  client.close();
  assert.equal(signals.length, 0);
  assert.deepEqual(actions, []);
});

test("short commands on the bundled server never queue a partial decode", async () => {
  const clips = [];
  const results = [];
  const s = new Speech(
    () => {},
    (audio, pending) => results.push(pending.text),
    null,
    16000,
  );
  s.useLocalTranscription(
    async (clip) => {
      clips.push(clip);
      return "Open Chrome";
    },
    assert.fail,
    () => true,
  );
  s.useCommandTiming();
  for (let i = 0; i < 48; i++) s.push(Buffer.alloc(640, 15));
  assert.equal(clips.length, 0);
  for (let i = 0; i < 13; i++) s.push(Buffer.alloc(640));
  await tick();
  assert.equal(clips.length, 1);
  assert.deepEqual(results, ["Open Chrome"]);
});

test("an ordinary gap between two words does not occupy the bundled decoder", () => {
  const s = new Speech(() => {}, assert.fail, null, 16000);
  let calls = 0;
  s.useLocalTranscription(async () => {
    calls++;
    return "";
  });
  s.useCommandTiming();
  for (const v of [14, 0, 16, 0])
    for (let i = 0; i < 10; i++) s.push(Buffer.alloc(640, v));
  assert.equal(calls, 0);
  s.reset();
});

test("bounded local gain raises quiet voices without clipping or altering raw microphone blocks", () => {
  const { commandPcm } = require("../app/speech");
  const input = Buffer.alloc(4);
  input.writeInt16LE(600);
  input.writeInt16LE(-900, 2);
  const out = commandPcm(input);
  assert.equal(out.readInt16LE(), 3600);
  assert.equal(out.readInt16LE(2), -5400);
  assert.equal(input.readInt16LE(), 600);
  for (const sample of [0, 100, -32768, 28500]) {
    input.writeInt16LE(sample);
    input.writeInt16LE(0, 2);
    assert.equal(commandPcm(input), input);
  }
});

test("local command clips have a silent tail at their native sample rate", () => {
  for (const rate of [16000, 24000]) {
    const s = new Speech(
      () => {},
      () => {},
      null,
      rate,
    );
    s.useLocalTranscription(async () => "");
    s.useCommandTiming();
    s.parts = [Buffer.alloc(rate / 25, 50)];
    const pcm = Buffer.from(s.clip().split(",")[1], "base64").subarray(44);
    assert.equal(pcm.length, Math.round(rate * 0.18) * 2);
    assert(pcm.subarray(rate / 25).every((v) => v === 0));
  }
});

test("brief dropouts in quiet speech are tolerated while four-frame bumps are ignored", () => {
  let starts = 0;
  const s = new Speech(() => starts++, assert.fail, null, 16000);
  s.useLocalTranscription(async () => "");
  s.useCommandTiming();
  for (const v of [10, 10, 10, 10, ...Array(14).fill(0)])
    s.push(Buffer.alloc(640, v));
  assert.equal(starts, 0);
  for (const v of [10, 10, 0, 10, 10, 0, 10, 10]) s.push(Buffer.alloc(640, v));
  assert.equal(starts, 1);
});

test("silence after a blank bundled transcript cannot cause duplicate inference", async () => {
  let calls = 0;
  let result;
  const s = new Speech(
    () => {},
    (wav, p) => {
      result = s.transcript(wav, new AbortController().signal, p);
    },
    null,
    16000,
  );
  s.useLocalTranscription(async () => {
    calls++;
    return "";
  });
  s.useCommandTiming();
  for (let i = 0; i < 30; i++) s.push(Buffer.alloc(640, i < 10 ? 12 : 0));
  await tick();
  assert.equal(await result, "");
  assert.equal(calls, 1);
});

test("separated bursts and resets cannot accumulate into a command", () => {
  const s = new Speech(assert.fail, assert.fail, null, 16000);
  s.useLocalTranscription(async () => "");
  s.useCommandTiming();
  for (let n = 0; n < 10; n++) {
    for (const v of [12, 12, 12, 12, 12, 0, 0, 0, 0])
      s.push(Buffer.alloc(640, v));
    if (n === 5) s.reset();
  }
});

test("a settled local shortcut encodes its command audio only once", async () => {
  let clips = 0,
    result;
  const s = new Speech(
    () => {},
    (url) => {
      result = url;
    },
    null,
    16000,
  );
  s.useLocalTranscription(
    async () => "Open Chrome",
    null,
    () => true,
  );
  s.useCommandTiming();
  const clip = s.clip.bind(s);
  s.clip = () => {
    clips++;
    return clip();
  };
  for (let i = 0; i < 23; i++) s.push(Buffer.alloc(640, i < 10 ? 12 : 0));
  await tick();
  assert.match(result, /^data:audio/);
  assert.equal(clips, 1);
});

test("the bundled decoder preserves a soft opening word before a louder app name", () => {
  for (const bundled of [false, true]) {
    const speech = new Speech(() => {}, assert.fail, null, 16000);
    speech.useLocalTranscription(async () => "");
    if (bundled) speech.useCommandTiming();
    for (let i = 0; i < 100; i++) speech.push(Buffer.alloc(640));
    const soft = Buffer.alloc(640);
    soft.writeInt16LE(120);
    for (let i = 0; i < 27; i++) speech.push(soft);
    assert(!speech.active);
    for (let i = 0; i < (bundled ? 6 : 4); i++)
      speech.push(Buffer.alloc(640, 11));
    assert(speech.active);
    assert.equal(speech.parts.length, bundled ? 40 : 14);
    if (bundled) assert.deepEqual(speech.parts.at(-33), soft);
    speech.reset();
    assert.equal(speech.parts.length, 0);
  }
});
