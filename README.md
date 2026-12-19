<p align="center">
  <img src="assets/icon.png" width="104" height="104" alt="Playground Skyfall app icon">
</p>

# Playground Skyfall

**By [Prabhmannat Singh](https://github.com/PRABHMANNAT)** · [MIT license](LICENSE) · [Commands](docs/commands.md) · [Privacy](SECURITY.md) · [Language guides](docs/languages/README.md)

Playground Skyfall is an open-source desktop assistant for Windows, macOS and Linux. Press **Ctrl+Space**, type or speak a request, and keep working in the app you already have open. Playground Skyfall can open folders, find controls, explain a screen and carry out approved actions.

The floating bar is 34 pixels tall at rest. The weekday and time follow your computer’s clock. Hover over the time for the full date. Drag the Playground logo to move it. Hover over the bar to reveal Settings. The bar, setup cards and menus share translucent surfaces, with solid backgrounds for higher contrast and support for reduced motion.

<p align="center">
  <img src="docs/screenshots/bar.png" width="320" alt="The compact Playground Skyfall command bar">
</p>

[PhoneBox setup](#one-button-on-phonebox) · [Reduce ChatGPT usage](#use-fewer-chatgpt-requests) · [Troubleshoot voice](#if-skyfall-misses-a-command) · [Benchmark](#voice-performance-on-windows)

## Quick start

Look for the white Playground logo on the dark rounded square in the Windows taskbar or system tray. On macOS, look in the Dock or menu bar.

1. [Run Playground Skyfall from source](#build-from-source). Choose **Decide later** in setup to try built-in commands without an account.
2. Open the bar with **Ctrl+Space** or **Ask Playground Skyfall** in the tray or menu bar. Type `label Hello` and press Enter.
3. Try `open downloads`, then `show numbers` to label controls in the active window. Use `click 2` to select a numbered control and review the preview.
4. Press **Esc** or **Stop** to interrupt an action. Choose **Quit Playground Skyfall** from the tray or menu bar to exit.

On Windows, turn on **Settings → Voice → Speak replies** to hear answers and confirmations. Choose a language with a matching voice installed on your PC. If automatic listening is off, press the microphone. Wait for the waveform before speaking. Let each reply finish before giving another command.

If your shortcut is taken, change it under **Settings → Shortcut**. For more control over actions, choose **Every click and keystroke** under **Settings → Ask before**.

## One button on PhoneBox

Use the same Playground button on your phone to start and quit the Windows app. The **laptop microphone** picks up your voice. The phone sends the shortcut.

1. Finish desktop setup and allow microphone access. Under **Settings → Voice**, enable local transcription, **Start listening when Playground Skyfall opens** and **Speak replies**.
2. In PhoneBox, point the Windows shortcut at `Playground Skyfall.exe` and set its arguments to `--phonebox-toggle`. Keep the dashboard button available on each page where you need it.
3. Tap once, wait for the waveform, then say **“Open Calculator”**. Let the reply finish. Speak again without touching the microphone. Tap the same button to cancel pending work and quit.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Closed
    Closed --> Listening : Tap
    Hidden --> Listening : Tap
    Listening --> Working : Speak
    Working --> Listening : Reply finishes
    Listening --> Closed : Tap again
    Working --> Closed : Tap to cancel
    Listening --> Idle : Stop
    Idle --> Closed : Tap while visible
    Idle --> Hidden : Hide bar
```

**Prefer a start-only button?** Use `--phonebox`. Another tap can restart an idle bar and leaves an active task alone. Neither mode approves actions.

For an existing `playground-skyfall` button pointing at `dist/win-unpacked/Playground Skyfall.exe`, run `node scripts/phonebox.js toggle` or `node scripts/phonebox.js listen` in this checkout while PhoneBox is running. The helper checks the registered path and settings version before saving.

## Use fewer ChatGPT requests

Choose **ChatGPT** with **Turn speech into text on this computer**. Skyfall checks local commands first. For more control, enable **Settings → Voice → Require “Ask ChatGPT”**. With that switch on, use the prefix for spoken questions that need ChatGPT. Typed input still works normally.

```mermaid
flowchart TD
    A[Speak into the laptop mic] --> B[Local Whisper]
    B --> C{Recognized words?}
    C -->|No| D[Keep listening quietly]
    C -->|Yes| E{Built-in command?}
    E -->|Yes| F[Answer or act locally]
    E -->|No| G{Prefix required and missing?}
    G -->|Yes| D
    G -->|No| H{Quick question?}
    H -->|Yes| I[ChatGPT receives text only]
    H -->|No| J[ChatGPT receives text and screen]
    J --> K[Review actions when required]
    I --> L[Show or speak reply]
    F --> L
    K --> L
```

| Try saying | What happens |
| --- | --- |
| **Open Calculator** · **Open Downloads** | Launch a known app or folder locally. |
| **Scroll down a little** · **Switch to the third tab** | Navigate in the focused app. |
| **What time is it?** · **What can I say?** | Read the clock or list examples locally. |
| **Ask ChatGPT, quick question, why is the sky blue?** | Send text without a new screenshot. Desktop actions are blocked for that turn. |
| **Ask ChatGPT, explain this window** | Send a screen image for visual help. |
| **Show usage** | Read this app's ChatGPT request and image counts since launch. |

The two **Ask ChatGPT** examples assume the switch is on. With it off, start directly with **Quick question** or **Explain this window**. Earlier messages and images can remain in the same conversation. Counts exclude other apps and do not estimate your bill or remaining tokens. [More commands](docs/commands.md) · [Privacy details](SECURITY.md#chatgpt-voice-controls)

## If Skyfall misses a command

| What you notice | What to try |
| --- | --- |
| The bar opens without a waveform | Finish setup and allow the desktop app to use the microphone. Check **Settings → Voice** and wait for the waveform before speaking. Cold starts can take a few seconds. |
| The waveform barely moves | In Windows **Settings → System → Sound → Input**, choose the laptop or headset microphone you intend to use and check its input meter. PhoneBox does not relay phone audio. |
| A brief “Didn’t catch that” appears | Skyfall keeps listening quietly. Wait for playback to end, then say “Open Calculator” once. Check the speech language if words are consistently wrong. |
| The words look right but nothing happens | Try the same words as text. If **Require “Ask ChatGPT”** is on, start non-local requests with “Ask ChatGPT”. Check the bar for a pending approval. |
| “Paused. You took over.” appears | Release any held key or mouse button and check which window is active. Resume only if the intended target is still there. The pause protects against input reaching the wrong window. |
| A reply appears without sound | Enable **Speak replies**, check the Windows output device and choose a language with an installed local voice. |

For a simple check, say **“Show usage”**, then **“Open Calculator”**, then **“Show usage”** again. The counts should stay the same. Press **Esc** at any time to stop listening.

## Build from source

Install Git and Node.js 24 with npm. Linux users should also install the [desktop tools](docs/linux.md). Run these commands in a terminal.

```sh
git clone https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative.git skyfall
cd skyfall
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm start
```

The first start downloads Electron. To build the optional local speech and vision helpers on Windows or macOS, install CMake and a C++ toolchain, then run `npm run servers` and restart Playground Skyfall. The speech build downloads Whisper weights. Choose **Keep it on this PC** or **Keep it on this Mac** to download the separate vision model.

To preview the project website locally, run `python -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [localhost:8000](http://localhost:8000/). The desktop assistant runs through Electron.

### App icon

The [original Playground logo](assets/playground-logo-white.png) is the source for the [desktop icon](assets/icon.png), [Windows icon](assets/playground.ico), tray icon and website favicon. Run `npm run assets` after changing the logo, then restart the app. Windows builds embed the icon in the executable. If a pinned shortcut still shows the old icon, unpin it and pin the updated app.

## Choose a connection

<img src="docs/screenshots/setup-ai.png" width="640" alt="Playground Skyfall setup with options for ChatGPT, local AI, an API key or a server">

| Option | How it works |
| --- | --- |
| Decide later | Use local commands with no AI account or API charges. |
| Use ChatGPT | Sign in with ChatGPT. Requests count toward your plan. |
| Keep it on this computer | Run a model locally after a one-time download of about 1.9 GB. |
| Use an API key | Connect an API provider such as OpenAI, Google or OpenRouter. Provider charges apply. |
| Connect your own server | Use a compatible endpoint, such as Ollama at `http://localhost:11434/v1`. |

**Live conversations can share your microphone and primary screen with the selected provider, including during pauses.** Check **Settings → Voice** before speaking and keep private windows closed. [Local setup](docs/local.md) · [What leaves your computer](SECURITY.md#what-leaves-your-computer) · [Cost estimates](docs/costs.md)

## Inside Playground Skyfall

Browse the [desktop screenshots](docs/screenshots/), [component sheet](docs/screenshots/components.png) and [106 design previews](design/SCREENS.md). The desktop screenshots use a sample account and example tasks.

| Ask a question | Choose what to approve |
| --- | --- |
| <img src="docs/screenshots/bar-reply.png" width="352" alt="An example answer about a budget"> | <img src="docs/screenshots/settings-ask.png" width="352" alt="Review preferences for desktop actions"> |

## Playground Skyfall vs. OpenAI Skydive

Playground Skyfall runs as a standalone desktop app. You choose the AI provider, use a local model or run built-in commands offline. It is independent of OpenAI.

## Demo

The original project's recordings show the desktop workflows behind Playground Skyfall. The current interface appears in the screenshots above.

[Shopping by voice](docs/demo/shopping.mp4) · [Desktop walkthrough](docs/demo/stargazing.mp4)

## Voice performance on Windows

A local test replayed six synthetic English phrases at two volume levels with fixed background noise. Each run used a warm Whisper server on the same laptop.

| Measurement across 12 samples | Earlier speech path | Updated speech path |
| --- | ---: | ---: |
| Exact transcripts, ignoring case | 11 / 12 | 12 / 12 |
| Local recognition calls | 26 | 12 |
| Median time from sample end to transcript | 1,385 ms | 567 ms |

These are recognition measurements. They exclude launch, desktop actions, network time and spoken playback. Your microphone, accent and room can change the results. Local recognition calls do not consume ChatGPT turns.

### Test your own samples

Put short English WAV files in a separate folder. Use mono 16 kHz, 16-bit PCM, at most 15 seconds and 1 MiB per file. Name each file with the expected phrase, such as `Open Calculator.wav`. On Windows, after building Whisper, run the following from the repository.

```sh
npm run bench:voice -- "C:/Voice samples" vendor/whisper/win-x64
```

The benchmark replays audio locally at 5.5% and 50% amplitude, without opening the microphone or executing commands. Each row reports a sample number, volume, decoder calls, elapsed milliseconds and a match flag. A missing detection counts as a miss and has no latency. [Timing and test method](docs/fast-voice.md)

## Development

| Command | Purpose |
| --- | --- |
| `npm run check` | Check formatting and run offline tests. |
| `npm run smoke` | Exercise the Electron interface with simulated inputs. |
| `npm run cli -- "request"` | Run a [text request](docs/cli.md) from a terminal. |
| `npm run pack` | Build an unpacked desktop app. |
| `npm run dist` | Build distribution packages for your platform. |

[Contributing](CONTRIBUTING.md) · [Product guide](PRODUCT.md) · [Design](DESIGN.md) · [Report an issue](https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative/issues)

## License

Copyright © 2026 Prabhmannat Singh for Playground Skyfall changes. Based on [Opensky](https://github.com/saadkamal/opensky) by Saad Kamal and contributors. Both are distributed under the [MIT license](LICENSE). Bundled tools, models and third-party assets retain their own terms. [Credits](demo/README.md#credits)
