[← Jazyky](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · slovenčina

Ovládajte počítač hlasom alebo písanými príkazmi. Opensky je experimentálna alternatíva s otvoreným zdrojovým kódom inšpirovaná projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Požiadajte Opensky, aby vám pri videohovore ukázal tlačidlo stlmenia mikrofónu alebo stiahol obrázok s prsteňmi. Na macOS, Windowse a Linuxe dokáže otvárať aplikácie, klikať, písať a pracovať vo viacerých oknách. Projekt vznikol ako pokus zistiť, či sa verejné API dokážu priblížiť rýchlosti ukážky Skydive. Aplikácia, testy a balíky vznikli pomocou GPT-6.3 Astra v Codexe. Model pre svoje požiadavky si vyberáte sami. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Stiahnutie a inštalácia

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Zostavenie zo zdrojového kódu](#build-from-source)

| Platforma | Stiahnite | Inštalácia |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Na Macu otvorte súbor DMG a presuňte Opensky do priečinka **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Vo Windowse spustite `Setup.exe`. Pre prenosný ZIP vytiahnite celý priečink a spusťte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — V Linuxe nainštalujte potrebné nástroje, rozbaľte archív a spustite `./opensky`. [Sprievodca Linuxu](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Aktualizácie skontrolujete cez **Settings → Preferences → Check for Updates** alebo z oblasti oznámení. Môžete zapnúť dennú kontrolu na GitHube. Inštalácia priamo z aplikácie funguje v macOS a s Linux AppImage. Archív `tar.gz` aktualizujte ručne.

Súbory pre macOS a Windows sú digitálne podpísané. Apple overil aplikáciu pre Mac aj obraz disku prostredníctvom svojej notarizačnej služby. Na Linux nainštalujte nástroj X11 nižšie alebo postupujte podľa príručky Omarchy pre experimentálnu podporu Hyprland s jedným aktívnym displejom. Ostatné Waylandové stolové počítače nie sú podporované. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Ukážka

[![Opensky nakupovanie hlasom na Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

V ukážke Opensky nájde ružový fotoaparát Instax Mini 13 v obchode JB Hi-Fi, otvorí recenziu a na požiadanie vloží fotoaparát do košíka. Nahrávka vznikla v Linuxe s ChatGPT a GPT-6.3 Astra v režime Fast. Priebeh trval 73 sekúnd. V 33-sekundovom videu sú vystrihnuté pauzy a pridaný syntetický hlas aj hudba. [Pozrieť s titulkami](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druhá ukážka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Druhá ukážka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](https://anilkumara9.github.io/astradesk/#stargazing)

## Prvé spustenie

Bez účtu vyberte **Skip for now**, napíšte `label Ahoj` a stlačte <kbd>Enter</kbd>. Zobrazí sa pozdrav.

1. **Connection** — Vyberte poskytovateľa a model počas nastavovania alebo v **Settings**. Opensky môže zistiť existujúcu konfiguráciu alebo prihlásenie do ChatGPT cez Codex. Bez nastavení ponúkne ako prvý Gemini 4 Live. Pre hlas hľadajte **Voice** alebo **Live audio + video**.
2. **Continue → Check all permissions** — Na Macu povoľte **Accessibility** a **Screen Recording**. Ak vás o to systém požiada, spustite Opensky znova. Pre hlas povoľte **Microphone**. Vo Windowse aplikácia neovláda okná spustené so zvýšenými oprávneniami. V Linuxe overí potrebné nástroje.
3. **Start listening** / **Use text only** — Vyberte hlas alebo text. Nastavenia textového modelu uložte tlačidlom **Save changes**. Poskytovateľ a model sa zobrazujú pod vstupným poľom a menia sa v **Settings → Connection**.

Na Macu vyberte **Settings → Permissions → Microphone → Allow**. Ak ste prístup odmietli, povoľte Opensky v nastaveniach macOS v časti **Privacy & Security → Microphone**. Aplikáciu úplne ukončite a znova spustite.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Lištu zobrazíte skratkou alebo ponukou v oblasti oznámení. Pri práci Opensky sa lišta odsunie. Ak je skratka obsadená, zmeňte ju v **Preferences**.

> [!IMPORTANT]
> **Stop** — Ukončite reláciu z lišty alebo z ponuky v oblasti oznámení. Gemini Live a MiniCPM Live zdieľajú zvuk mikrofónu a hlavnú obrazovku aj počas ticha. MiniCPM spracúva prenos lokálne. **Listen automatically on launch** — Po zapnutí tejto voľby sa zdieľanie spustí pri otvorení Opensky. Zatvorte súkromné okná a sledujte vykonávané akcie. [Súkromnosť a toky údajov](../../SECURITY.md)

<kbd>Esc</kbd> — Počas úlohy stlačte raz na zastavenie a znova do jednej sekundy na skrytie lišty. V Omarchy použite pravidlá plávajúceho okna a skratky z príručky. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Jazyk a lokálne príkazy

**Settings → Connection → Language** — Vyberte si jazyk pre krátke hlasové príkazy a odpovede alebo použite automatické detekcie na zmenu jazyka. **Automatic** · [Zostavenie zo zdrojového kódu](#build-from-source) · [Výber jazyka](../screenshots/languages.png)

Zadajte tieto príklady do lišty a vyskúšajte príkazy bez modelu. `Posuň stránku nadol` · `Posuň stránku nahor` · `Otvor kalkulačku` · `Otvor prehliadač`

Vpište príkaz priamo do pruhy, aby ste preskočili model. Zastavte každú živú sériu, aby ste ukončili vysielanie obrazovky a mikrofónu. Pri prvej skúške použite prázdny dokument alebo prezerateľnú stránku.

| Typ | Výsledok |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otvorte aplikáciu dostupnú na počítači. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Prečítajte si pod ukazovateľom. |
| `click` · `type Hello` | Kliknite na ukazovateľ alebo zadajte do aktívnej aplikácie. Ak chcete podávať, stlačte položku Enter. |
| `press primary+a` · `select all` | Vyberte všetky pomocou príkazu + A na Mac alebo Ctrl + A na Windows a Linux. |
| `next tab` · `zoom in` · `bold the selection` | Použite klávesnice aplikácie skratky. |
| `open downloads` | **Downloads** |
| `label Ahoj` | Ukáž dočasnú značku. |
| `screenshot` · `record 3` | Nahradajte striekačku s snímkou obrazovky alebo uložte tichý WebM v priečinku Filmy alebo videá. Záznam podporuje 1 až 15 sekúnd. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dlhšie požiadavky závisia od modelu. Pre offline hovor použite viacjazyčný Whisper, keď podporuje jazyk. Šepka môže zle počuť reč a rozpoznané príkazy môžu okamžite konať, takže zostaňte na klávesnici. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Zadajte žiadosť</td><td>Spýtaj sa nahlas</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Vyberte prepojenie a model</td><td>Skontrolujte povolenia počítača a mikrofónu</td></tr>
</table>

Tieto snímky zobrazujú príkladové údaje na macOS. Kontroly povolenia sa líšia podľa operačného systému. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Výber pripojenia

**Settings → Connection** — Gemini Live je užitočné, keď sa obrazovka mení, keď hovoríte. Ak je Codex už prihlásený do ChatGPT, hlasový model môže využívať kvótu plánu bez samostatných kreditov API. Vyberte miestnu možnosť po stiahnutí modelu na prácu offline.

| Spolupráca | Ako to funguje a čo potrebujete |
| --- | --- |
| ChatGPT · Codex | Posiela krátky hlasový klip a snímek obrazovky po pauze. Zaregistrujte sa s ChatGPT a vyberte si pre hovor hlasový model. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Prenos zvukových a obrazovkových aktualizácií pomocou predvoleného modelu nižšie. `gemini-4-live` · [Google Gemini API kľúč](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Prenos zvukových a obrazovkových aktualizácií cez OpenRouter. Kľúč potrebuje prístup v reálnom čase, momentálne v alfa. `google/gemini-3.8-live` · [OpenRouter API kľúč](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Strémuje zvuk a posiela snímek obrazovky, keď začne reč, plus nový obrázok na konci, ak sa obrazovka zmení. Použite kľúč OpenAI API s prístupom v reálnom čase. Toto je účtované oddelene od ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | V prípade potreby odošle text a snímku obrazovky. Na hlasové príkazy použite lokálny Whisper. Predvolený model má vyššiu cenu. `google/gemini-4-neon-fast` · [Kľúč API portálu](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Posiela textovú žiadosť alebo hlasový klip s snímkou obrazovky. Vyberte si model, ktorý podporuje obrázky a nástrojové hovory a pred použitím reči skontrolujte podporu hlasu. `google/gemini-4-neon` · [Katalog vzorov](https://openrouter.ai/models) |
| Ollama | Používa nainštalovaný model miestneho videnia. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Používa model videnia naložený v aplikácii Studio na tomto počítači. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimentálny lokálny mikrofón a prenos obrazovky. Odpovede v texte bez druhého modelu alebo klávesy API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky udržuje Codex pripravený medzi požiadavkami. Pomocou podporovaných modelov, ako je GPT-6.3 Astra, rýchlejšie nastavenia skrátia pauzu, ktorá končí príkaz z 360 na 260 ms a môžu využiť viac z vášho povolenia. Na dlhšie pauzy v vetrach použite predvolené nastavenia kódexu. Neúspešná požiadavka sa nezmení na platené účtovanie API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Začnite zdieľať pomocou ovládania mikrofónu. Stop končí obe potoky. Textový režim posiela obrázky na požiadanie a odpovede sa zobrazujú v priečku.
- **OpenAI Realtime** — Vyberte alebo zadajte identifikáciu modelu. Zachránený model má prednosť pred environmentálnou premennou. `OPENSKY_MODEL`
- **Vercel AI Gateway** — V **Settings → Connection** vložte kľúč API a vyberte model, ktorý prijíma obrázky a podporuje volanie nástrojov. Pre hlas spustite Whisper a stlačte **Refresh**. Zvuk zostáva v počítači. Ak je potrebný model, Vercel a vybraný poskytovateľ dostanú prepis a snímky obrazovky. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Kľúč API vložte v **Settings** alebo pred spustením nastavte premennú prostredia. Obe možnosti OpenRouter používajú jeden kľúč. Zmena poskytovateľa vypne automatické počúvanie. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokálne modely

Najprv si stiahnite modelové súbory. Lokálne služby fungujú oddelene od spoločnosti Opensky a môžu fungovať bez poplatkov za internet alebo API po nastavení. Opensky sa pripojí k lokálnemu počítaču a v prípade zlyhania lokálneho servera sa nezmení na poskytovateľa cloudu. [Úplný miestny príruč na nastavenie](../local.md)

- **Ollama** — Spustite Ollama a vypnite jeho cloudové funkcie. Stiahnite model podporujúci obrázky, vyberte ho v **Settings → Connection → Ollama** a nastavenia uložte. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Na Macu alebo vo Windowse načítajte v MonstarX Studio model podporujúci obrázky, napríklad 4-bitový Qwen4 35B-A3B. Zdieľanie cez sieť nechajte vypnuté. Po zmene modelu stlačte v Opensky **Refresh**. V Studiu 0.6.0 vypnite **Memory Saver** pre obrázky. `127.0.0.1:8080`
- **Whisper** — Nasledujúce príkazy zostavia whisper.cpp a stiahnu viacjazyčný model `base` (148 MB). Model `small` má 488 MB. Potrebujete Node.js 22.18 alebo novší, CMake, nástroje C++, curl a tar. Server bol vyskúšaný na Apple Silicon. Verzie pre Windows a Linux sú experimentálne. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Nechajte server bežať. V **Settings → Connection** vyberte Ollama, MonstarX Studio alebo Vercel AI Gateway a stlačte **Refresh**. Počkajte na **Whisper ready**. Povoľte mikrofón a vyskúšajte posun. Pri zhode prepisu so vstavaným príkazom Opensky preskočí snímku obrazovky aj obrazový model. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Nasledujúce príkazy spustite v naklonovanom repozitári Studia. Súbory modelu majú približne 6,8 GB. Vyberte **MiniCPM Live** a stlačte **Start listening**. Server dostáva po jednej sekunde zvuku a jednom JPEG, aj počas ticha. Odpovedá textom. **Stop** ukončí reláciu a v režime **Memory Saver** uvoľní model z pamäte. Server v termináli zastavíte stlačením <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Oneskorenie a architektúra

Opensky sa priamo zaoberá rozpoznanými miestnymi príkazmi. Pri iných žiadostiach zachytáva obrazovku, keď vybrané pripojenie potrebuje obrázok. V inžinierskom článku sa vysvetľuje rozhodnutie o snímaní obrazovky, prečo sa zdá, že niekoľko modelov chýba rovnaká kontrolná schránka a ako boli vykonané živé audio a video testy. [Vo vnútri Openskyho](https://saadkamal.github.io/opensky/inside-opensky/)

V simulovanom prostredí sa pozadie zmenilo z modrého na červené v polovici hlasového záznamu. Gemini Live vo všetkých ôsmich pokusoch odpovedal „červené“, po štyrikrát na každý model. Časy sú mediány skutočných volaní API so syntetickou rečou. Pripojenie sa vytvára raz za reláciu. Druhý čas plynie od konca reči po prvú požiadavku na akciu pred kliknutím alebo stlačením klávesu.

| Živý model | Spolupráca v sekúndách | Koniec reči do akcie v sekúndách |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google obmedzuje video Gemini Live na jednu snímku za sekundu. V testoch prišla prvá požiadavka na akciu po skončení reči. Skydive meria čas od zobrazenia novej informácie po kliknutie, preto výsledky nemožno priamo porovnať. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video limit](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metóda skúšky a údaje](../latency.md)

S načítaným Whisperom na M3 Max so 48 GB pamäte uplynulo od konca reči po požiadavku na posun 369 ms a pri opakovaní 309 ms. Snímka obrazovky nebola potrebná. Pri 20 pokusoch s `label` na Apple Silicon s otvorenou lištou bol medián 7,7 ms a 95. percentil 10,1 ms po aktualizáciu vrstvy, pred obnovením displeja.

Nižšie uvedené testy požiadali modely videnia, aby ukazovali na sedem ovládacích prvkov. Časovanie začína s obrázkom v pamäti a končí po tom, čo Opensky skontroluje navrhovanú značku. Do výsledkov sú započítané aj neúspešné pokusy.

| Model videnia | Medián v sekúnoch | Známky vnútri cieľa |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

V inom teste MiniCPM Live pomenoval novú farbu vo všetkých šiestich pokusoch s už načítaným modelom. Medián do textovej odpovede bol 1,31 s. V samostatnej relácii **Memory Saver** znížil najvyššiu nameranú spotrebu pamäte servera z 11,47 na 9,89 GiB. [Lokálne načasovanie modelov a skóre](../latency.md#local-models) · [Surové výsledky](../benchmarks/)

## Náklady

Opensky je bezplatný. Vstavané príkazy a lokálne modely nemajú poplatky za API. ChatGPT využíva kvótu Codexu. Odhady v amerických dolároch predpokladajú 30 šesťsekundových hlasových príkazov za hodinu, jednu akciu a následnú požiadavku na príkaz a novú reláciu každé tri príkazy.

| Spolupráca | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minút zdieľania na hodinu | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minút zdieľania na hodinu | $3.08 | $15.39 | $24.63 |

Oba riadky pre Gemini Live počítajú s rovnakými 30 príkazmi. Cena závisí od toho, ako dlho medzi príkazmi zostáva zapnuté zdieľanie mikrofónu a obrazovky. [Ceny a predpoklady](../costs.md)

## Riešenie problémov a súkromie

- Ak sa pruh nie je otvorený, skontrolujte klávesnicu pomocou menu na tanieri. Hyprland môže zasiahnuť predvolené kľúče. Sledujte návod Omarchy a skúste skratku zastaviť pred delegovaním desktopových akcií. [Sprievodca Linuxu](../linux.md)
- Ak kliknutia, písanie alebo zachytávanie zlyhajú, skontrolujte povolenia na macOS a požadované stolové nástroje na Linux. Skúste porovnať s prázdnym dokumentom a skontrolujte zosúladenie ukazovateľa, ak používate rozmerovanie zobrazenia. Na Linuxu môže Opensky zaznamenať pohyb ukazovateľa počas úlohy, ale nemôže spoľahlivo zistiť, keď začnete písať.
- Ak je zoznam modelov prázdny, spustite lokálny server a stlačte **Refresh**. Ak vidíte **Text only**, skontrolujte Whisper a povolenie pre mikrofón. Pre MiniCPM uvoľnite pamäť ostatných veľkých modelov a počkajte na jeho prvé načítanie.
- Poskytovatelia cloudu môžu prijímať snímanie obrazovky, zvuk alebo transkripcie v závislosti od pripojenia. Miestne služby používajú loopback adresy. Iné softvéry na počítači by sa mohli prezradiť ako miestny server a zastavený proces MiniCPM môže zanechať dočasné mediálne súbory. [Bezpečnosť a súkromie](../../SECURITY.md)

<a name="build-from-source"></a>

## Zostavenie zo zdrojového kódu

Použite Node.js 24 a npm. Na Linux, nainštalujte najprv stolové nástroje. [Sprievodca Linuxu](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Velenie | Účelom |
| --- | --- |
| `npm run check` | Skontrolujte formátovanie a spustite offline testy. |
| `npm run smoke` | Začni izolovaný grafický test s syntetickými obrazovkami a bez modelových hovorov. |
| `npm run test:gemini` | Zmerajte žiadosť Gemini Live pomocou simulovaného pracovného miesta. Môžu sa uplatniť poplatky za API. [Pokyny na skúšanie](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Skúste miestny model s vzorkami obrazovky. [Lokálne referenčné hodnoty](../latency.md#local-models) |
| `npm run pack` | Vytvorte a skontrolujte nevybalenú aplikáciu pre súčasný operačný systém. |
| `npm run dist` | Vytvorte inštalátory a archívy pre cieľový systém. |

Pri hlásení chyby zahrnite svoj operačný systém, vstup, ktorý ste vyskúšali a čo sa stalo. V príspevkovom príručke sa vysvetľujú ovládače stolových počítačov, rozpoznanie príkazov, modelové zasadnutia a kontroly uvoľňovania. [Vyhlásenie problému](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Príspevok pre prispievateľov](../../CONTRIBUTING.md)

## Licencia

Licencia MIT dovoľuje používať, upravovať a vytvárať vlastné verzie Opensky. Nepotrebujete účet Opensky ani súkromný server. Služby a modely tretích strán majú vlastné podmienky. [MIT](../../LICENSE) · [Referenčné úvery](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
