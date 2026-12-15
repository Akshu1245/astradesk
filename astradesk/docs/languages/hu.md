[← Nyelvek](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · magyar

Vezéreld gépedet hanggal vagy szöveggel. Az Opensky az [OpenAI Skydive](https://openai.com/index/meet-skydive/) ihlette kísérleti, nyílt forráskódú alternatíva.

Kérd meg az Openskyt, hogy mutassa meg a némítógombot egy videóhívásban, vagy töltse le a képet, amelyen gyűrűk látszanak. Alkalmazásokat nyit meg, kattint, gépel és több ablakban is dolgozik macOS-en, Windowson és Linuxon. A projekt annak kipróbálásával kezdődött, hogy nyilvános API-kkal mennyire lehet megközelíteni a Skydive sebességét. Az alkalmazás, a tesztek és a csomagok a Codexben, GPT-6.3 Astra segítségével készültek. Te választod ki a kéréseidet feldolgozó modellt. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Letöltés és telepítés

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Fordítás forráskódból](#build-from-source)

| Platform | Letöltés | Beépítés |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Macen húzd az Openskyt a DMG-fájlból az **Applications** mappába. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Windowson futtasd a `Setup.exe` fájlt. A hordozható ZIP-re, húzza ki az egész mappát és indítsa `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Linuxon telepítsd az eszközöket, majd kicsomagolás után futtasd a `./opensky` parancsot. [Linux útmutató](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Frissítést a **Settings → Preferences → Check for Updates** menüpontban vagy az értesítési területről kereshetsz. A napi GitHub-ellenőrzés bekapcsolható. Az alkalmazáson belüli telepítés macOS-en és Linux AppImage esetén működik. A `tar.gz` csomagot kézzel frissítsd.

A macOS- és Windows-letöltések digitálisan alá vannak írva. A Mac-alkalmazást és a lemezképet az Apple notarizációs szolgáltatása is ellenőrizte. A Linuxon telepítse az alábbi X11 eszközt, vagy kövesse az Omarchy útmutatót egy aktív kijelzővel kísérleti Hyprland támogatásra. A többi Wayland asztali számítógépet nem támogatják. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Bemutató

[![Opensky hangbeli vásárlás Linuxon](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

A bemutatóban az Opensky talál egy rózsaszín Instax Mini 13 fényképezőgépet a JB Hi-Fi oldalán, megnyit egy értékelést, és kérésre a kosárba teszi. A felvétel Linuxon készült ChatGPT-vel és GPT-6.3 Astra modellel, Fast módban. A futás 73 másodpercig tartott. A 33 másodperces videóból kivágták a szüneteket, majd mesterséges narrációt és zenét adtak hozzá. [Megtekintés felirattal](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Második bemutató · 3:40 · 2048 → LibreOffice → Excalidraw → háttérkép](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Második bemutató · 3:40 · 2048 → LibreOffice → Excalidraw → háttérkép](https://anilkumara9.github.io/astradesk/#stargazing)

## Első indítás

Fiók nélkül válaszd a **Skip for now** lehetőséget, írd be a `label Szia` parancsot, majd nyomj <kbd>Enter</kbd>-t.

1. **Connection** — A beállításkor vagy a **Settings** menüben válassz szolgáltatót és modellt. Az Opensky felismerheti a meglévő beállításokat és a Codexen keresztüli ChatGPT-bejelentkezést. Beállítások nélkül elsőként a Gemini 4 Live modellt ajánlja. Hanghoz keress **Voice** vagy **Live audio + video** jelzést.
2. **Continue → Check all permissions** — Macen engedélyezd az **Accessibility** és **Screen Recording** hozzáférést, majd szükség esetén nyisd meg újra az Openskyt. Beszédhez engedélyezd a **Microphone** hozzáférést. Windowson a rendszergazdai ablakok nem vezérelhetők. Linuxon az app ellenőrzi az eszközöket.
3. **Start listening** / **Use text only** — Válassz hangot vagy szöveget. A szöveges modell beállításait a **Save changes** gombbal mentsd. A szolgáltató és a modell a beviteli mező alatt látható és a **Settings → Connection** menüben módosítható.

Macen válaszd a **Settings → Permissions → Microphone → Allow** lehetőséget. Ha korábban megtagadtad a hozzáférést, engedélyezd az Openskyt a macOS **Privacy & Security → Microphone** beállításánál. Lépj ki teljesen az alkalmazásból, majd indítsd újra.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — A sávot billentyűparanccsal vagy az értesítési területről hozhatod elő. Munka közben a sáv félreáll. Ütközés esetén módosítsd a billentyűparancsot a **Preferences** menüben.

> [!IMPORTANT]
> **Stop** — A sávból vagy az értesítési terület menüjéből leállíthatod a munkamenetet. A Gemini Live és a MiniCPM Live csendben is továbbítja a mikrofonhangot és az elsődleges képernyő képét. A MiniCPM helyben dolgozza fel ezeket. **Listen automatically on launch** — Bekapcsolva az Opensky megnyitásakor rögtön elindul a megosztás. Zárd be a bizalmas tartalmú ablakokat, és figyeld a műveleteket. [A magánélet és az adatáramlás](../../SECURITY.md)

<kbd>Esc</kbd> — Futó feladatnál nyomd meg egyszer a leállításhoz, majd egy másodpercen belül ismét a sáv elrejtéséhez. Omarchyn használd az útmutató lebegőablak-szabályait és billentyűparancsait. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Nyelv és helyi parancsok

**Settings → Connection → Language** — Válassza ki a nyelvét a rövid hangparancsokra és válaszokra, vagy használja az automatikus észlelést a nyelvek cseréjére. **Automatic** · [Fordítás forráskódból](#build-from-source) · [Nyelvválasztó](../screenshots/languages.png)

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

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Írja be a kérést</td><td>Kérdezd hangosan!</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Válasszon kapcsolatot és modellt</td><td>Ellenőrizze az asztali és a mikrofon engedélyeit</td></tr>
</table>

Ezek a képernyőfelvételek bemutatják a macOS példákat. Az engedélyezési ellenőrzések az operációs rendszerektől eltérnek. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Kapcsolat választása

**Settings → Connection** — A Gemini Live hasznos, ha a képernyő megváltozik, miközben beszélsz. Ha a Codex már csatlakozik a ChatGPT-hez, egy hangmodell külön API-hitelek nélkül használhatja a terv kibocsátási egységét. Válasszon egy helyi lehetőséget, miután letöltötte a modellt, hogy offline működjön.

| Kapcsolat | Hogyan működik és mire van szükséged? |
| --- | --- |
| ChatGPT · Codex | Küld egy rövid hangot és képernyőképet egy szünet után. Jelentkezzen be a ChatGPT-vel, és válasszon egy hangképes beszédmodellt. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Az audio és képernyő frissítéseket az alábbi alapértelmezett modellt használva sugározza. `gemini-4-live` · [Google Gemini API kulcsa](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | A hang- és képernyő-frissítéseket az OpenRouter-on keresztül közvetíti. A kulcsnak valós idejű hozzáférésre van szüksége, jelenleg alfa. `google/gemini-3.8-live` · [OpenRouter API kulcsa](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | A hangát sugározza és egy képernyőképet küld, amikor a beszéd kezdődik, plusz egy friss képet a végén, ha a képernyő megváltozik. Használjon egy OpenAI API kulcsot valós idejű hozzáféréssel. Ezt külön számlázzák a ChatGPT-től. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Szükség esetén szöveget és képernyőképet küld. A hangparancsokhoz használj helyi Whispert. Az alapértelmezett modell drágább ársávba tartozik. `google/gemini-4-neon-fast` · [Gateway API kulcsa](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Küld egy szöveges kérelemet vagy hangfelvételt egy képernyőképezéssel. Válasszon egy olyan modellt, amely támogatja a képeket és az eszközhívásokat, és ellenőrizze, hogy van-e hangtámogatás, mielőtt a beszédet használná. `google/gemini-4-neon` · [A modellkatalógus](https://openrouter.ai/models) |
| Ollama | Beépített helyi látási modellt használ. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Használja a látásmodellt, amit a stúdió alkalmazásban töltenek be a számítógépen. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimentális helyi mikrofon és képernyő áramlás. Válaszok szövegben, második modell vagy API kulcs nélkül. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky készen tartja a Codexot a kérések között. A támogatott modellek, mint például a GPT-6.3 Astra, a gyorsabb beállítások csökkentik a parancs befejező szünetet 360-ról 260 ms-re, és többet használhatnak az engedélyből. Hosszú állomások esetén használd a Codex alapértelmezett beállításait. A nem teljesített kérelem nem vált ki a fizetett API számlázásra. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Kezdje meg megosztani a mikrofon vezérlésével. A stop mindkét patak végét jelenti. A szöveges mód képet küld igényre, és a válaszok a sávban jelennek meg.
- **OpenAI Realtime** — Válassza ki vagy adja be a modell azonosítóját. A mentett modell elsőbbséget kap a környezeti változatnál. `OPENSKY_MODEL`
- **Vercel AI Gateway** — A **Settings → Connection** menüben add meg az API-kulcsot, és válassz olyan modellt, amely támogatja a képeket és az eszközhívásokat. Beszédhez indítsd el a Whispert, majd nyomd meg a **Refresh** gombot. A hang a gépeden marad. Ha a modellre szükség van, a Vercel és a választott szolgáltató megkapja az átiratot és a képernyőképeket. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Illeszd be az API-kulcsot a **Settings** menüben, vagy állítsd be a környezeti változót az indítás előtt. A két OpenRouter-lehetőség közös kulcsot használ. A szolgáltatóváltás kikapcsolja az automatikus figyelést. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Helyi modellek

Először töltse le a modellfájlokat. A helyi szolgáltatások külön működnek az Opensky-től, és a beállítás után internet vagy API díj nélkül működhetnek. Az Opensky csatlakozik a helyi gépre, és ha a helyi szerver nem működik, nem vált át a felhőszolgáltatóhoz. [Teljes helyi beállítási útmutató](../local.md)

- **Ollama** — Indítsd el az Ollamát, és kapcsold ki a felhőfunkcióit. Tölts le egy képeket kezelő modellt, válaszd ki a **Settings → Connection → Ollama** menüben, és mentsd a beállítást. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Tölts be egy képeket kezelő modellt, például a 4 bites Qwen4 35B-A3B modellt a MonstarX Studióban Macen vagy Windowson. Hagyd kikapcsolva a hálózati megosztást. Modellváltáskor nyomd meg az Opensky **Refresh** gombját. A Studio 0.6.0-ban képekhez kapcsold ki a **Memory Saver** módot. `127.0.0.1:8080`
- **Whisper** — Az alábbi parancsok lefordítják a whisper.cpp-t, és letöltik a többnyelvű `base` modellt (148 MB). A `small` modell 488 MB-os. Szükséges a Node.js 22.18 vagy újabb verziója, a CMake, egy C++ eszközlánc, a curl és a tar. A kiszolgálót Apple Silicon gépen tesztelték. A Windows- és Linux-változat kísérleti. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Hagyd futni a kiszolgálót. A **Settings → Connection** menüben válaszd az Ollama, a MonstarX Studio vagy a Vercel AI Gateway lehetőséget, majd kattints a **Refresh** gombra. Várd meg a **Whisper ready** jelzést. Engedélyezd a mikrofont, és próbáld ki a görgetési parancsot. Ha az átirat beépített parancsnak felel meg, nincs szükség képernyőképre vagy képfeldolgozó modellre. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Futtasd az alábbi parancsokat a Studio klónozott tárolójában. A modellfájlok mérete körülbelül 6,8 GB. Válaszd a **MiniCPM Live** modellt, majd a **Start listening** gombot. A kiszolgáló másodpercenként kap hangot és egy JPEG-képet, csendben is. Szöveggel válaszol. A **Stop** lezárja a munkamenetet és **Memory Saver** módban eltávolítja a modellt a memóriából. A kiszolgáló leállításához használd a terminálban ezt a billentyűkombinációt: <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Késleltetés és architektúra

Opensky közvetlenül kezel a helyi parancsnokságokat. A többi kérelemhez a képernyőt rögzíti, amikor a kiválasztott csatlakozásnak képre van szüksége. A mérnöki cikk megmagyarázza a képernyőfelvétel döntését, hogy miért tűnt, hogy több modell nem találta meg ugyanazt az ellenőrző dobozt, és hogyan futottak el az élő hang- és videótestek. [Opensky belsejében](https://saadkamal.github.io/opensky/inside-opensky/)

A szimulált asztalon a hangfelvétel közben a háttér kékről pirosra váltott. A Gemini Live mind a nyolc próbában a pirosat nevezte meg, modellenként négy próbában. A számok szintetikus beszéddel végzett valódi API-hívások mediánjai. A kapcsolat munkamenetenként egyszer épül fel. A második idő a beszéd végétől az első műveletkérésig tart, a kattintás vagy billentyűleütés előtt.

| Életbeli modell | Kapcsolat másodpercek alatt | A beszéd vége a cselekvésre másodpercek alatt. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

A Google másodpercenként egy képkockára korlátozza a Gemini Live videóját. A tesztben az első műveletkérés a beszéd vége után érkezett. A Skydive az új információ megjelenése és a kattintás közötti időt méri, ezért a számok közvetlenül nem hasonlíthatók össze. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Videóhatár](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [A vizsgálati módszer és adatok](../latency.md)

A már betöltött Whisperrel, 48 GB memóriás M3 Max gépen a görgetés a beszéd végétől a műveletkérésig 369 ms, ismételve 309 ms volt, képernyőkép készítése nélkül. Apple Silicon gépen nyitott sávnál 20 `label`-futtatásnál a fedőréteg frissítéséig 7,7 ms volt a medián és 10,1 ms a 95. percentilis, a kijelző frissítése előtt.

Az alábbi vizsgálatok során a látásmodellek hét vezérlőre mutatnak. Az időzítés a memóriában lévő képpel kezdődik és azután végződik, hogy Opensky ellenőrizte a javasolt jelzést. A sikertelen kísérletek is beleszámítanak.

| Látásmodell | Medián másodpercekben | Márkák a célpontban |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Egy másik tesztben a MiniCPM Live már betöltött állapotban mind a hat alkalommal felismerte az új színt. A szöveges válaszidő mediánja 1,31 s volt. Egy külön mérésben a **Memory Saver** 11,47 GiB-ról 9,89 GiB-ra csökkentette a kiszolgáló mért memóriacsúcsát. [Helyi modell időzítése és pontszámolás](../latency.md#local-models) · [A nyers eredmények](../benchmarks/)

## Költségek

Az Opensky ingyenes. A beépített parancsok és helyi modellek után nincs API-díj. A ChatGPT a Codex-keretet használja. A dollárban megadott becslés óránként 30 hat másodperces hangparancsot, parancsonként egy műveletet és egy követő kérést, valamint három parancsonként új munkamenetet feltételez.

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
- Ha a kattintások, az írás vagy a rögzítés nem sikerül, ellenőrizze a macOS-on és a Linux-on szükséges asztali eszközökre vonatkozó engedélyeket. Ellenőrizze egy üres dokumentumot, és ellenőrizze a mutató összehangolását, ha a kijelző skálázását használja. A Linuxon az Opensky észlelheti a mutató mozgását egy feladat során, de nem tudja megbízhatóan észlelni, amikor elkezdesz írni.
- Ha üres a modelllista, indítsd el a helyi kiszolgálót, és nyomd meg a **Refresh** gombot. Ha **Text only** látszik, ellenőrizd a Whispert és a mikrofonengedélyt. A MiniCPM első betöltéséhez szabadíts fel memóriát a többi nagy modell bezárásával, és várj.
- A felhőszolgáltatók képernyőfelvételeket, hangot vagy transzkriptákat kaphatnak a kapcsolattól függően. A helyi szolgálatok folyamodási címeket használnak. A számítógépen található egyéb szoftverek egy helyi szervert jelölhetnek ki, és egy megállított MiniCPM folyamat ideiglenes médiafájlokat hagyhat hátra. [Biztonság és magánélet](../../SECURITY.md)

<a name="build-from-source"></a>

## Fordítás forráskódból

Használd a Node.js 24 és az npm. A Linuxon először telepítsd be az asztali eszközöket. [Linux útmutató](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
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

Ha hibát jelentesz, szerezd be az operációs rendszert, a beadványt, amit megpróbáltál és mi történt. A hozzájáruló útmutató megmagyarázza az asztali vezérlőket, a parancsfelismerést, a modell üléseket és a kibocsátási ellenőrzést. [Jelentés](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Segítő útmutató](../../CONTRIBUTING.md)

## Licenc

Az MIT-licenc engedi az Opensky használatát, módosítását és saját változatok készítését. Opensky-fiók és privát háttérszolgáltatás nélkül is működik. A külső eszközöknek, modelleknek és szolgáltatásoknak saját feltételeik vannak. [MIT](../../LICENSE) · [Mutatási hitelek](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
