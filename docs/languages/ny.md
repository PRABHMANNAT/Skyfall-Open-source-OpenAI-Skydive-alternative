[← Zilankhulo](README.md) · Chichewa · [English](../../README.md)

<p align="center">
  <a href="https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative"><img src="../social.png" width="600" alt="Playground Skyfall"></a>
</p>

# Playground Skyfall — Pulogalamu yabwino kwambiri ya khodi yotseguka yolowa m’malo mwa OpenAI Skydive

**Playground Skyfall ndi wothandizira wa AI waulere pa macOS, Windows ndi Linux.** Muuzeni ndi mawu kapena pomulembera kuti atsegule mapulogalamu, adine mabatani ndi kulemba m’mawindo osiyanasiyana. Gwiritsani ntchito [ChatGPT](#connections) kudzera mu Codex kapena sankhani [Gemini Live](#connections). Popanda intaneti, gwiritsani ntchito [Ollama](#local) ndi [Whisper](#local).

**[Tsitsani pulogalamu](#download)** · [Kugula polankhula · 33 s](../demo/shopping.mp4) · [Kuyamba kugwiritsa ntchito](#quick-start) · [Kuyerekezera Playground Skyfall ndi OpenAI Skydive](#compare)

<p align="center">
  <a href="../demo/shopping.mp4"><img src="../demo/skyfall.gif" width="640" alt="Kugula polankhula · 33 s"></a>
</p>

**“Ungandionetse zimene ogula ananena?”** Playground Skyfall yazindikira kuti ndemanga imodzi yokha pa tsamba la kamera yapinki ikunena za kamera yoyera.

[Malamulo a m’kompyuta](#commands) · [Sankhani kulumikiza](#connections) · [Mitundu yoyenda m’kompyuta](#local) · [Liwiro la mayankho](#latency) · [Mtengo](#costs) · [Mangani ndi khodi](#build-from-source)

<a id="download"></a>

## Tsitsani pulogalamu

[Playground Skyfall · Node.js 24 + npm](#build-from-source) · [Linux](../linux.md) · [Settings → More → Updates](https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative/releases)

<a id="quick-start"></a>

## Kuyamba kugwiritsa ntchito

1. Tsegulani Playground Skyfall ndipo tsatirani kukonza. Imayesa maikolofoni, imakuthandizani kusankha AI, ndipo imapempha chilolezo chofunika.
2. Mulibe akaunti? Sankhani **Decide later** ndipo malizani kukonza. Kenako lembani `label Moni` pa bala ndipo dinani <kbd>Enter</kbd>. Chizindikiro chidzaoneka kwa kanthawi. [`open downloads`](../commands.md) imatsegula foda ya Downloads.
3. Playground Skyfall imafunsa isanatumize, kugula, kufufuta, kusuntha kapena kujambula chinthu. Dinani kapena nenani **Allow**. Kuti mulipire kapena kufufuta, muyenera kudina kapena kugwiritsa ntchito makiyi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Playground Skyfall**

Mawu ali kale pa Mac ndi Windows. Kumeneko, zolankhula zanu nthawi zambiri zimasanduka mawu olembedwa pa kompyuta yanu. Mukamacheza mwachindunji, mawu anu amapita ku AI imeneyo. ChatGPT imakumvaninso mwachindunji ngati **Turn speech into text on this computer** ndi yozimitsa, monga zimakhalira poyamba pa Linux. Onani **Settings → Voice** musanalankhule. Ngati maikolofoni ndi yozimitsa, tsegulani **Settings → Access**.

### Gwiritsani ntchito chilankhulo chanu

Tsegulani **Settings → Voice → Language**. **Automatic** imasintha zilankhulo, kapena sankhani Chichewa. Yesani `Kodi pa sikirini pali chiyani?` ndi mtundu womva Chichewa. Malamulo ali pansipa amagwira ntchito popanda mtundu wa AI.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Malamulo a m’kompyuta

| Lamulo | Zotsatira |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Imatsegula pulogalamu yomwe ilipo. |
| `scroll down` · `scroll up 400` | Imasuntha pansi pa cholozera. |
| `click` | Imadina pomwe pali cholozera. Tumizani ndi Enter. |
| `type Hello` | Imalemba “Hello” mu pulogalamu yogwira. |
| `press primary+a` | Imatumiza Command+A pa Mac kapena Ctrl+A pa Windows ndi Linux. |
| `label Moni` · `label Look here` | Imaonetsa chizindikiro cha kanthawi. |
| `screenshot` | Imaika chithunzi cha chophimba m’malo mwa zomwe zili m’bolodi lokopera. |
| `record 3` | Imasunga WebM yopanda mawu mu Movies kapena Videos. Sankhani masekondi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dinani **Stop** pa bala kapena pa thireyi kutha kugawana musanalembe. <kbd>Esc</kbd> imayimitsa ntchito ngati njira yachidule ikugwira. Kuyidinanso mkati mwa sekondi kumabisa bala. Pa Hyprland ikani [Super + Alt + Esc](../../packaging/omarchy/skyfall.lua) kapena yendetsani `skyfall --stop`. Zomwe zinachitika kale zimatsalabe.

## Kugula polankhula

Mu vidiyo Playground Skyfall inapeza Instax Mini 13 yapinki ku JB Hi-Fi, inatsegula ndemanga, kenako inaika kamera m’ngolo itapemphedwa. Mayeso pa Linux ndi GPT-6.3 Astra mu **Fast** anatenga masekondi 73. Nthawi yodikirira inadulidwa, ndipo mawu ofotokozera ndi nyimbo zinawonjezedwa.

[![Kugula polankhula · 33 s](../demo/shopping-preview.jpg)](../demo/shopping.mp4)

[**Kugula polankhula · 33 s**](../demo/shopping.mp4) · [MP4](../demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → chithunzi chatsopano cha pa desiki](../demo/stargazing-preview.jpg)](../demo/stargazing.mp4)

[**3:40 · 2048 → LibreOffice → Excalidraw → chithunzi chatsopano cha pa desiki**](../demo/stargazing.mp4)

### Mawindo a Playground Skyfall

| **Ask Playground Skyfall** | **Settings** |
| --- | --- |
| ![Ask Playground Skyfall](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Kuyerekezera Playground Skyfall ndi OpenAI Skydive

| | Playground Skyfall | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Tsitsani pulogalamu | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Sankhani kulumikiza | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Mtengo](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Kodi ndikufunika ChatGPT?** Ayi. Malamulo omwe ali kale mu pulogalamuyi amagwira ntchito popanda akaunti. Ntchito za pa intaneti zingafune ndalama zina.

**Kodi ndingalamule ndi mawu popanda intaneti?** Inde. **Keep it on this Mac** / **this PC** — Zachinsinsi ndi zaulere mukatsitsa 1.9 GB kamodzi. [Mitundu yoyenda m’kompyuta](#local)

**Kodi ndingapemphe Playground Skyfall kuchita chiyani?** “Ndionetse batani lozimitsira maikolofoni.”

[Playground Skyfall vs. OpenAI Skydive (English)](../../README.md#skyfall-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Sankhani kulumikiza

| **Settings → Your AI** | Sankhani kulumikiza |
| --- | --- |
| **Use ChatGPT** | Imagwiritsa ntchito pulani yanu ya ChatGPT. |
| **Keep it on this Mac** / **this PC** | Zachinsinsi ndi zaulere mukatsitsa 1.9 GB kamodzi. |
| **Use an API key** | OpenAI · Google · OpenRouter · Vercel · DeepSeek · TrustedRouter |
| **Connect your own server** | [Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · LM Studio · vLLM · Azure OpenAI |

| **Use an API key** | **Model** | **Live conversation** |
| --- | --- | --- |
| [OpenAI API](https://platform.openai.com/api-keys) | `gpt-6.1-terra` | `gpt-realtime-2.1` |
| [Google AI Studio](https://aistudio.google.com/apikey) | `gemini-4-neon` | `gemini-4-live` |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `openai/gpt-6.1-terra` | `google/gemini-3.8-live` |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | `openai/gpt-6.1-terra` | – |
| [DeepSeek API](https://platform.deepseek.com/api_keys) | `deepseek-flash` | – |
| [TrustedRouter API](https://trustedrouter.com/console/api-keys) | `anthropic/claude-haiku-5.5` | – |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `TRUSTEDROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `DEEPSEEK_API_KEY` · `OPENAI_API_KEY`

[What leaves your computer? (English)](../../SECURITY.md#what-leaves-your-computer)

<a id="local"></a>

## Mitundu yoyenda m’kompyuta

- **Keep it on this Mac** / **this PC** — Zachinsinsi ndi zaulere mukatsitsa 1.9 GB kamodzi.
- **Connect your own server** — Pa Linux, kapena pa model yanu, yambitsani seva ndipo lembani adilesi yake. Mawu pa Linux amafuna Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Zachinsinsi

Gemini Live ndi MiniCPM Live zimagawana maikolofoni ndi chophimba chachikulu ngakhale muli chete. MiniCPM imagwira m’kompyuta ndipo ingasiye mafayilo a kanthawi ikagwa. **Start listening when Playground Skyfall opens** imayamba kugawana mukatsegula. Tsekani mawindo achinsinsi ndipo yang’anirani zochita zake. Mtundu ungadina polakwika kapena kutenga mawu a pa tsamba ngati malamulo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Liwiro la mayankho

Mu mayeso maziko anasintha kuchokera kubuluu kupita ku wofiira mkati mwa mawu. Mayankho asanu ndi atatu anati wofiira. Kulumikiza ndiponso kuchokera pakutha kwa mawu mpaka pempho loyamba kunatenga 0.83 ndi 1.31 s pa Gemini 4 Live, 3.47 ndi 1.16 s pa Gemini 3.8 Live ya OpenRouter. Kudina sikunawerengedwe. Gemini imatumiza [chithunzi chimodzi pa sekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Mayeso a [Skydive](https://learn.chatgpt.com/docs/features/skydive) amawerenga kuona kusintha ndi kudina.

Pa M3 Max ya 48 GB, Whisper yokonzeka inapempha kusuntha pa 369 ms kuchokera ku mawu omaliza ndi 309 ms pobwereza. Sanafune chithunzi. Nthawi yapakati ya `label` pa mayeso 20 inali 7.7 ms. Tebulo lili ndi mayeso asanu ndi awiri pa mtundu, kuchokera ku chithunzi m’chikumbukiro mpaka kutsimikizira chizindikiro. MiniCPM inazindikira mtundu watsopano ka 6 pa 6, pakati pa 1.31 s. Pa mayeso ena Memory Saver inatsitsa kukumbukira kuchokera pa 11.47 kufika pa 9.89 GiB.

| Mtundu wa zithunzi | Nthawi yapakati | Zizindikiro zolondola |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Playground Skyfall](https://prabhmannat.github.io/Skyfall-Open-source-OpenAI-Skydive-alternative/inside-skyfall/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Mtengo

Playground Skyfall ndi yaulere. Malamulo ndi mitundu ya m’kompyuta zilibe mtengo wa API. ChatGPT imagwiritsa ntchito gawo la Codex. Kuyerekezera kwa USD kuli ndi malamulo 30 a masekondi 6 mu ola, chochita ndi kutsatira pa lamulo, ndi gawo latsopano pa malamulo atatu. Mizere ya Gemini Live imasiyana ndi nthawi yogawana.

| Kulumikiza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kuthetsa mavuto

Mawu ali kale pa Mac ndi Windows. Kumeneko, zolankhula zanu nthawi zambiri zimasanduka mawu olembedwa pa kompyuta yanu. Mukamacheza mwachindunji, mawu anu amapita ku AI imeneyo. ChatGPT imakumvaninso mwachindunji ngati **Turn speech into text on this computer** ndi yozimitsa, monga zimakhalira poyamba pa Linux. Onani **Settings → Voice** musanalankhule. Ngati maikolofoni ndi yozimitsa, tsegulani **Settings → Access**. [GitHub Issues](https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative/issues)

<a id="build-from-source"></a>

## Mangani ndi khodi

Pulogalamuyi, mayeso ndi mapaketi zinapangidwa mu Codex ndi [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Gwiritsani ntchito Node.js 24 ndi npm. Pa Linux yambani ndi [zida za pa desiki](../linux.md).

```sh
git clone https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative.git skyfall
cd skyfall
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm start
```

Yendetsani `npm run check` poyesa popanda intaneti, `npm run smoke` poyesa chophimba, ndi `npm run test:local -- ollama` poyesa mtundu wa m’kompyuta. `npm run pack` ndi `npm run dist -- --publish never` zimamanga mapaketi. `npm run test:gemini` ikhoza kulipiritsa API.

## Thandizo ndi layisensi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Playground Skyfall ndi ntchito yodziyimira yokha yokhala ndi layisensi ya MIT. Mungagwiritse ntchito, kusintha kapena kupanga kope lanu. Akaunti ya Playground Skyfall kapena seva yachinsinsi sifunika. Mitundu ndi mautumiki ena ali ndi malamulo awo. Ufulu wa olemba 2026 Saad Kamal ndi othandizira Playground Skyfall.
