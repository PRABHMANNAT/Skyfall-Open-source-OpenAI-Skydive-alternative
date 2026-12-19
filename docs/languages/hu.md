[← Nyelvek](README.md) · magyar · [English](../../README.md)

<p align="center">
  <a href="https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative"><img src="../social.png" width="600" alt="Playground Skyfall"></a>
</p>

# Playground Skyfall — Az OpenAI Skydive legjobb nyílt forráskódú alternatívája

**Az Playground Skyfall ingyenes MI-asszisztens macOS, Windows és Linux rendszerekhez.** Mondd el vagy írd le, melyik alkalmazást nyissa meg, hová kattintson, és mit írjon az egyes ablakokba. Használd a [ChatGPT](#connections)-t a Codexen keresztül, vagy válaszd a [Gemini Live](#connections)-ot. Az [Ollama](#local) és a [Whisper](#local) segítségével internet nélkül is dolgozhatsz.

**[Letöltés és telepítés](#download)** · [Bemutató · 33 s](../demo/shopping.mp4) · [Első indítás](#quick-start) · [Az Playground Skyfall és az OpenAI Skydive összehasonlítása](#compare)

<p align="center">
  <a href="../demo/shopping.mp4"><img src="../demo/skyfall.gif" width="640" alt="Bemutató · 33 s"></a>
</p>

**„Megmutatod az értékeléseket?”** Az Playground Skyfall észreveszi, hogy a rózsaszín fényképezőgép oldalán található egyetlen értékelés a fehér modellről szól.

[Kapcsolat választása](#connections) · [Helyi modellek](#local) · [Késleltetés és architektúra](#latency) · [Költségek](#costs) · [Fordítás forráskódból](#build-from-source)

<a id="download"></a>

## Letöltés és telepítés

[Playground Skyfall · Node.js 24 + npm](#build-from-source) · [Linux](../linux.md) · [Settings → More → Updates](https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative/releases)

## Bemutató

[![Playground Skyfall hangbeli vásárlás Linuxon](../demo/shopping-preview.jpg)](../demo/shopping.mp4)

A bemutatóban az Playground Skyfall talál egy rózsaszín Instax Mini 13 fényképezőgépet a JB Hi-Fi oldalán, megnyit egy értékelést, és kérésre a kosárba teszi. A felvétel Linuxon készült ChatGPT-vel és GPT-6.3 Astra modellel, Fast módban. A futás 73 másodpercig tartott. A 33 másodperces videóból kivágták a szüneteket, majd mesterséges narrációt és zenét adtak hozzá. [Megtekintés felirattal](../demo/shopping.mp4) · [MP4](../demo/shopping.mp4)

[![Második bemutató · 3:40 · 2048 → LibreOffice → Excalidraw → háttérkép](../demo/stargazing-preview.jpg)](../demo/stargazing.mp4)

[Második bemutató · 3:40 · 2048 → LibreOffice → Excalidraw → háttérkép](../demo/stargazing.mp4)

<a id="quick-start"></a>

## Első indítás

1. Nyissa meg az Playground Skyfallt, és kövesse a beállítást. Kipróbálja a mikrofont, segít MI-t választani, és kéri a szükséges hozzáférést.
2. Nincs fiókja? Válassza ezt: **Decide later**, és fejezze be a beállítást. Ezután írja be a sávba: `label Szia`, majd nyomja meg az <kbd>Enter</kbd>t. Rövid időre megjelenik egy címke. Az [`open downloads`](../commands.md) megnyitja a Letöltések mappát.
3. Az Playground Skyfall kérdez, mielőtt bármit elküld, megvesz, töröl, áthelyez vagy rögzít. Nyomja meg vagy mondja ki: **Allow**. Fizetéshez és törléshez kattintani kell, vagy a billentyűket használni.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Playground Skyfall**

A hang a Macen és a Windowson az alkalmazás része. Ott a beszéd alapértelmezés szerint az Ön gépén alakul szöveggé. Élő beszélgetésnél a hangja az adott MI-hez kerül. A ChatGPT is közvetlenül hallja Önt, ha a **Turn speech into text on this computer** ki van kapcsolva, ahogy Linuxon kezdetben van. Beszéd előtt nézze meg itt: **Settings → Voice**. Ha a mikrofon ki van kapcsolva, nyissa meg ezt: **Settings → Access**.

> [!IMPORTANT]
> **Stop** — A sávból vagy az értesítési terület menüjéből leállíthatod a munkamenetet. A Gemini Live és a MiniCPM Live csendben is továbbítja a mikrofonhangot és az elsődleges képernyő képét. A MiniCPM helyben dolgozza fel ezeket. **Start listening when Playground Skyfall opens** — Bekapcsolva az Playground Skyfall megnyitásakor rögtön elindul a megosztás. Zárd be a bizalmas tartalmú ablakokat, és figyeld a műveleteket. [A magánélet és az adatáramlás](../../SECURITY.md)

<kbd>Esc</kbd> — Futó feladatnál nyomd meg egyszer a leállításhoz, majd egy másodpercen belül ismét a sáv elrejtéséhez. Omarchyn használd az útmutató lebegőablak-szabályait és billentyűparancsait. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `skyfall --stop` · [Hyprland](../../packaging/omarchy/skyfall.lua)

### Nyelv és helyi parancsok

**Settings → Voice → Language** — Válassza ki a nyelvét a rövid hangparancsokra és válaszokra, vagy használja az automatikus észlelést a nyelvek cseréjére. **Automatic** · [Fordítás forráskódból](#build-from-source) · [Nyelvválasztó](../screenshots/settings-voice.png)

Írd be ezeket a példákat a sávba, ha modell nélkül szeretnéd futtatni őket. `Görgess lefelé` · `Görgess felfelé` · `Nyisd meg a számológépet` · `Nyisd meg a böngészőt`

Írd be egy parancsot közvetlenül a sávba, hogy kihagyd a modellt. Leállítson minden élő műsort, hogy véget érjen a képernyő és a mikrofon áramlásának. Az első vizsgálat során használjon üres dokumentumot vagy letörölhető oldalt.

| A típus | Az eredmény |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Nyisd ki egy alkalmazást az asztalnál. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Forogj a mutató alatt. |
| `click` · `type Hello` | Kattintson a mutatóra, vagy írja be az aktív alkalmazásba. Nyomja meg a "Enter"-t, hogy elküldje. |
| `press primary+a` · `select all` | Válassza ki a Command+A-t Mac-on vagy a Ctrl+A-t Windows-on és Linux-on. |
| `next tab` · `zoom in` · `bold the selection` | Használd az alkalmazás billentyűzeti lejáratait. |
| `open downloads` | **Downloads** |
| `label Szia` | Mutasd ki egy ideiglenes címkét. |
| `screenshot` · `record 3` | Cserélje ki a lemezlapot egy képernyőképezéssel, vagy mentse meg egy néma WebM-t a Filmek vagy Videók mappában. A felvétel 1-15 másodperc. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

A hosszabb igények a modelltől függnek. Offline beszédhez használd a többnyelvű Whisper-t, ha támogatja a nyelvet. A suttogás rosszul hallhatja a beszédet, és egy felismerett parancs azonnal felléphet, ezért maradjon a billentyűzetnél. [Whisper](../benchmarks/whisper.md)

| **Ask Playground Skyfall** | **Settings** |
| --- | --- |
| ![Ask Playground Skyfall](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Az Playground Skyfall és az OpenAI Skydive összehasonlítása

| | Playground Skyfall | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Letöltés és telepítés | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Kapcsolat választása | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Költségek](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Szükségem van a ChatGPT-re?** Nem. A beépített parancsok fiók nélkül is működnek. A felhőszolgáltatásokért külön díjat számíthatnak fel.

**Működik a hangvezérlés internet nélkül?** Igen. **Keep it on this Mac** / **this PC** — Privát és ingyenes egyetlen 1.9 GB-os letöltés után. [Helyi modellek](#local)

**Mit kérhetek az Playground Skyfall alkalmazástól?** „Mutasd meg a mikrofon némítógombját.”

[Playground Skyfall vs. OpenAI Skydive (English)](../../README.md#skyfall-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Kapcsolat választása

| **Settings → Your AI** | Kapcsolat választása |
| --- | --- |
| **Use ChatGPT** | Az Ön ChatGPT-előfizetését használja. |
| **Keep it on this Mac** / **this PC** | Privát és ingyenes egyetlen 1.9 GB-os letöltés után. |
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

## Helyi modellek

- **Keep it on this Mac** / **this PC** — Privát és ingyenes egyetlen 1.9 GB-os letöltés után.
- **Connect your own server** — Linuxon vagy saját modellhez indítson el egy kiszolgálót, és adja meg a címét. Linuxon a hanghoz Whisper kell.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Késleltetés és architektúra

Playground Skyfall közvetlenül kezel a helyi parancsnokságokat. A többi kérelemhez a képernyőt rögzíti, amikor a kiválasztott csatlakozásnak képre van szüksége. A mérnöki cikk megmagyarázza a képernyőfelvétel döntését, hogy miért tűnt, hogy több modell nem találta meg ugyanazt az ellenőrző dobozt, és hogyan futottak el az élő hang- és videótestek. [Playground Skyfall belsejében](https://prabhmannat.github.io/Skyfall-Open-source-OpenAI-Skydive-alternative/inside-skyfall/)

A szimulált asztalon a hangfelvétel közben a háttér kékről pirosra váltott. A Gemini Live mind a nyolc próbában a pirosat nevezte meg, modellenként négy próbában. A számok szintetikus beszéddel végzett valódi API-hívások mediánjai. A kapcsolat munkamenetenként egyszer épül fel. A második idő a beszéd végétől az első műveletkérésig tart, a kattintás vagy billentyűleütés előtt.

| Életbeli modell | Kapcsolat másodpercek alatt | A beszéd vége a cselekvésre másodpercek alatt. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

A Google másodpercenként egy képkockára korlátozza a Gemini Live videóját. A tesztben az első műveletkérés a beszéd vége után érkezett. A Skydive az új információ megjelenése és a kattintás közötti időt méri, ezért a számok közvetlenül nem hasonlíthatók össze. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Videóhatár](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [A vizsgálati módszer és adatok](../latency.md)

A már betöltött Whisperrel, 48 GB memóriás M3 Max gépen a görgetés a beszéd végétől a műveletkérésig 369 ms, ismételve 309 ms volt, képernyőkép készítése nélkül. Apple Silicon gépen nyitott sávnál 20 `label`-futtatásnál a fedőréteg frissítéséig 7,7 ms volt a medián és 10,1 ms a 95. percentilis, a kijelző frissítése előtt.

Az alábbi vizsgálatok során a látásmodellek hét vezérlőre mutatnak. Az időzítés a memóriában lévő képpel kezdődik és azután végződik, hogy Playground Skyfall ellenőrizte a javasolt jelzést. A sikertelen kísérletek is beleszámítanak.

| Látásmodell | Medián másodpercekben | Márkák a célpontban |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Egy másik tesztben a MiniCPM Live már betöltött állapotban mind a hat alkalommal felismerte az új színt. A szöveges válaszidő mediánja 1,31 s volt. Egy külön mérésben a **Memory Saver** 11,47 GiB-ról 9,89 GiB-ra csökkentette a kiszolgáló mért memóriacsúcsát. [Helyi modell időzítése és pontszámolás](../latency.md#local-models) · [A nyers eredmények](../benchmarks/)

<a id="costs"></a>

## Költségek

Az Playground Skyfall ingyenes. A beépített parancsok és helyi modellek után nincs API-díj. A ChatGPT a Codex-keretet használja. A dollárban megadott becslés óránként 30 hat másodperces hangparancsot, parancsonként egy műveletet és egy követő kérést, valamint három parancsonként új munkamenetet feltételez.

| Kapcsolat | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 perc osztás óránként | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 perc megosztás óránként | $3.08 | $15.39 | $24.63 |

A Gemini Live mindkét sora ugyanazzal a 30 paranccsal számol. A költség attól függ, mennyi ideig osztod meg a mikrofont és a képernyőt a parancsok között. [Árak és feltételezések](../costs.md)

## Hibaelhárítás és adatvédelem

- Ha a sáv nem nyílik, használja a tányér menüjét, hogy ellenőrizze a billentyűzet rövidebb útját. A Hyprland felfoghatja az alapértelmezett kulcsokat. Kövesse az Omarchy útmutatót, és tesztelje a megállítási lejáratot, mielőtt az asztali műveleteket delegálná. [Linux útmutató](../linux.md)
- Ha a kattintások, az írás vagy a rögzítés nem sikerül, ellenőrizze a macOS-on és a Linux-on szükséges asztali eszközökre vonatkozó engedélyeket. Ellenőrizze egy üres dokumentumot, és ellenőrizze a mutató összehangolását, ha a kijelző skálázását használja. A Linuxon az Playground Skyfall észlelheti a mutató mozgását egy feladat során, de nem tudja megbízhatóan észlelni, amikor elkezdesz írni.
- A felhőszolgáltatók képernyőfelvételeket, hangot vagy transzkriptákat kaphatnak a kapcsolattól függően. A helyi szolgálatok folyamodási címeket használnak. A számítógépen található egyéb szoftverek egy helyi szervert jelölhetnek ki, és egy megállított MiniCPM folyamat ideiglenes médiafájlokat hagyhat hátra. [Biztonság és magánélet](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Fordítás forráskódból

Az alkalmazás, a tesztek és a csomagok a Codexben, [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) segítségével készültek.

Használd a Node.js 24 és az npm. A Linuxon először telepítsd be az asztali eszközöket. [Linux útmutató](../linux.md)

```sh
git clone https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative.git skyfall
cd skyfall
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm start
```

| Parancsnok. | Cél |
| --- | --- |
| `npm run check` | Ellenőrizze a formázást, és futtassa el az offline teszteket. |
| `npm run smoke` | Indítsunk egy izolált grafikus tesztet szintetikus képernyő adatokkal, és nincs modellhívás. |
| `npm run test:gemini` | Mérje a Gemini Live kérést egy szimulált asztali rendszerrel. Az API díjak alkalmazhatók. [A vizsgálati utasítások](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Ellenőrizze a helyi modellt a képernyőmintákkal. [Helyi referenciaértékek](../latency.md#local-models) |
| `npm run pack` | Készítsen és ellenőrizze az aktuális operációs rendszer kipakoltatott alkalmazását. |
| `npm run dist` | A célrendszer telepítésének és archívumának kiépítése. |

Ha hibát jelentesz, szerezd be az operációs rendszert, a beadványt, amit megpróbáltál és mi történt. A hozzájáruló útmutató megmagyarázza az asztali vezérlőket, a parancsfelismerést, a modell üléseket és a kibocsátási ellenőrzést. [Jelentés](https://github.com/PRABHMANNAT/Skyfall-Open-source-OpenAI-Skydive-alternative/issues/new?template=bug.yml) · [Segítő útmutató](../../CONTRIBUTING.md)

## Licenc

Az MIT-licenc engedi az Playground Skyfall használatát, módosítását és saját változatok készítését. Playground-Skyfall-fiók és privát háttérszolgáltatás nélkül is működik. A külső eszközöknek, modelleknek és szolgáltatásoknak saját feltételeik vannak. [MIT](../../LICENSE) · [Mutatási hitelek](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Playground Skyfall contributors.
