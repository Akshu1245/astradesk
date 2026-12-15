[← Jazyky](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · čeština

Ovládejte počítač hlasem i textem. Opensky je experimentální alternativa s otevřeným zdrojovým kódem inspirovaná projektem [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Požádejte Opensky, aby při videohovoru ukázal na tlačítko ztlumení mikrofonu nebo stáhl obrázek s prsteny. Na macOS, Windows a Linuxu může otevírat aplikace, klikat, psát a pracovat ve více oknech. Projekt vznikl jako pokus zjistit, zda se s veřejnými API dá přiblížit rychlosti Skydive. Aplikace, testy a instalační balíčky byly vytvořeny pomocí GPT-6.3 Astra v Codexu. Model pro své požadavky si vybíráte sami. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Stažení a instalace

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Sestavení ze zdrojového kódu](#build-from-source)

| Platforma | Stáhnout | Instalace |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Na Macu otevřete soubor DMG a přetáhněte Opensky do složky **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Ve Windows spusťte `Setup.exe`. Pro přenosný ZIP vytáhněte celý složku a spuštějte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — V Linuxu nainstalujte potřebné nástroje, rozbalte archiv a spusťte `./opensky`. [Linuxový průvodce](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Aktualizace zkontrolujete v **Settings → Preferences → Check for Updates** nebo v oznamovací oblasti. Lze zapnout denní kontrolu na GitHubu. Aplikace dokáže aktualizaci nainstalovat na macOS a v Linuxu při použití AppImage. Balíček `tar.gz` aktualizujte ručně.

Soubory ke stažení pro macOS a Windows jsou podepsané. Apple ověřil aplikaci pro Mac i obraz disku prostřednictvím své notarizační služby. Na Linuxu nainstalujte níže uvedený nástroj X11 nebo následujte průvodce Omarchy pro experimentální podporu Hyprlandu s jedním aktivním displejem. Ostatní Waylandské počítače nejsou podporovány. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Ukázka

[![Opensky nakupování hlasem na Linuxu](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

V ukázce Opensky našel růžový fotoaparát Instax Mini 13 v obchodě JB Hi-Fi, otevřel recenzi a na požádání přidal fotoaparát do košíku. Záznam vznikl v Linuxu s ChatGPT a GPT-6.3 Astra v režimu Fast. Průběh trval 73 sekund. Ve 33sekundovém videu jsou vystřižené pauzy a přidaný syntetický komentář a hudba. [Přehrát s titulky](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druhá ukázka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Druhá ukázka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](https://anilkumara9.github.io/astradesk/#stargazing)

## První spuštění

Pro vyzkoušení bez účtu zvolte **Skip for now**, zadejte `label Ahoj` a stiskněte <kbd>Enter</kbd>. Uvidíte pozdrav.

1. **Connection** — Vyberte poskytovatele a model při prvním nastavení nebo v **Settings**. Opensky umí zjistit nastaveného poskytovatele nebo přihlášení k ChatGPT přes Codex. Bez konfigurace nabídne nejprve Gemini 4 Live. Pro řeč hledejte **Voice** nebo **Live audio + video**.
2. **Continue → Check all permissions** — Na Macu povolte **Accessibility** a **Screen Recording**. Pokud vás o to systém požádá, znovu spusťte Opensky. Pro hlas povolte **Microphone**. Ve Windows nelze ovládat okna spuštěná s vyššími oprávněními. V Linuxu aplikace ověří potřebné nástroje.
3. **Start listening** / **Use text only** — Vyberte hlas nebo text. U textového modelu uložte změny přes **Save changes**. Poskytovatel a model jsou vidět pod vstupním polem a můžete je změnit v **Settings → Connection**.

Na Macu vyberte **Settings → Permissions → Microphone → Allow**. Pokud jste přístup odmítli, povolte Opensky v nastavení macOS **Privacy & Security → Microphone**. Potom aplikaci úplně ukončete a znovu spusťte.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Lištu zobrazíte zkratkou nebo nabídkou v oznamovací oblasti. Během provádění úkolu lišta nepřekáží. Pokud se zkratka překrývá s jinou aplikací, změňte ji v **Preferences**.

> [!IMPORTANT]
> **Stop** — Ukončete relaci z lišty nebo z nabídky v oznamovací oblasti. Gemini Live a MiniCPM Live sdílejí zvuk z mikrofonu i hlavní obrazovku, i když nemluvíte. MiniCPM zpracovává přenos místně. **Listen automatically on launch** — Po zapnutí této volby se sdílení spustí při otevření Opensky. Zavřete soukromá okna a sledujte prováděné akce. [Soukromí a toky dat](../../SECURITY.md)

<kbd>Esc</kbd> — Jedním stiskem během úkolu zastavíte práci a dalším do jedné sekundy skryjete lištu. Pro Omarchy použijte pravidla plovoucího okna a zkratky z příručky. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Jazyk a místní příkazy

**Settings → Connection → Language** — Vyberte si svůj jazyk pro krátké hlasové příkazy a odpovědi nebo použijte automatické detekci pro změnu jazyka. **Automatic** · [Sestavení ze zdrojového kódu](#build-from-source) · [Výběr jazyka](../screenshots/languages.png)

Zadejte tyto příklady do lišty a vyzkoušejte si příkazy bez modelu. `Posuň stránku dolů` · `Přejdi nahoru` · `Otevři kalkulačku` · `Otevři prohlížeč`

Zapíšejte příkaz přímo do pruhy, abyste přeskočili model. Zastavte jakoukoliv živou sérii, abyste ukončili vysílání obrazovky a mikrofonu. Při první zkoušce použijte prázdný dokument nebo převrátitelnou stránku.

| Typ | Výsledek |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otevři aplikaci dostupnou na počítači. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Skládejte pod ukazatelem. |
| `click` · `type Hello` | Klikněte na ukazatel nebo zadajte do aktivní aplikace. K podání stiskněte položku Enter. |
| `press primary+a` · `select all` | Vyberte všechny pomocí příkazu + A na Mac nebo Ctrl + A na Windows a Linux. |
| `next tab` · `zoom in` · `bold the selection` | Použijte klávesnice aplikace. |
| `open downloads` | **Downloads** |
| `label Ahoj` | Ukažte dočasnou značku. |
| `screenshot` · `record 3` | Nahradit desku s snímačem obrazovky, nebo uložit tichý WebM v složce Filmy nebo videa. Záznam podporuje 1 až 15 sekund. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Další požadavky závisí na modelu. Pro offline řeč používejte vícejazyčný Whisper, pokud podporuje jazyk. Šepka může špatně slyšet řeč a rozpoznatelný příkaz může okamžitě jednat, takže zůstaňte na klávesnici. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Vložte žádost</td><td>Zeptejte se nahlas</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Vyber spojení a model</td><td>Zkontrolujte oprávnění počítače a mikrofonu</td></tr>
</table>

Tyto snímky zobrazují příkladové údaje na macOS. Kontroly povolení se liší podle operačního systému. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Výběr připojení

**Settings → Connection** — Gemini Live je užitečný, když se obrazovka mění, když mluvíte. Pokud je Codex již přihlášen k ChatGPT, může hlasový model využívat příspěvek plánu bez samostatných úvěrů API. Vyberte si místní možnost po stažení modelu, aby fungovala offline.

| Spojení | Jak to funguje a co potřebujete |
| --- | --- |
| ChatGPT · Codex | Po přestávce posílá krátký hlasový klip a snímek obrazovky. Přihlaste se s ChatGPT a vyberte si pro řeč hlasový model. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Přenosu zvukových a obrazovkových aktualizací pomocí výchozího modelu níže. `gemini-4-live` · [Google Gemini API klíč](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Provozuje zvukové a obrazovkové aktualizace prostřednictvím OpenRouter. Klíč potřebuje přístup v reálném čase, v současné době v alfa. `google/gemini-3.8-live` · [OpenRouter API klíč](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Přenáší zvuk a odesílá snímek obrazovky, když začíná řeč, plus čerstvý obrázek na konci, pokud se obrazovka změní. Použijte klíč OpenAI API s přístupem v reálném čase. Toto je účtováno odděleně od ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | V případě potřeby odešle text a snímek obrazovky. Pro hlasové příkazy přidejte místní Whisper. Výchozí model má vyšší sazbu. `google/gemini-4-neon-fast` · [Klíč API brány](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Posílá textovou žádost nebo hlasový klip s snímkem obrazovky. Vyberte si model, který podporuje obrázky a výzvy nástrojů, a před použitím řeči zkontrolujte podporu hlasu. `google/gemini-4-neon` · [Katalog vzorů](https://openrouter.ai/models) |
| Ollama | Používá instalovaný model místního vidění. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Používá model vidění naložený v aplikaci Studio na tomto počítači. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimentální místní mikrofon a přenos obrazovky. Odpovědi v textu bez druhého modelu nebo klíče API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky udržuje Codex připravený mezi žádostmi. S podporovanými modely, jako je GPT-6.3 Astra, rychlejší nastavení zkrácí pauzu, která končí příkaz z 360 na 260 ms a může využít více z vašeho povolení. Pro delší pauzy ve věcech použijte nastavení Codex. Neúspěšná žádost nepřejde na placené účtování API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Začněte sdílet s ovládáním mikrofonu. Zastavení končí oba proudy. Textový režim posílá obrázky na požadavek a odpovědi se objeví v bare.
- **OpenAI Realtime** — Vyberte nebo zadajte identifikační model. Zachráněný model má přednost před environmentální proměnnou. `OPENSKY_MODEL`
- **Vercel AI Gateway** — V **Settings → Connection** vložte klíč API a vyberte model, který přijímá obrázky a umí volat nástroje. Pro hlas spusťte Whisper a stiskněte **Refresh**. Zvuk zůstává ve vašem počítači. Pokud je potřeba model, Vercel a vybraný poskytovatel obdrží přepis a snímky obrazovky. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Klíč API vložte v **Settings** nebo před spuštěním nastavte proměnnou prostředí. Obě možnosti OpenRouter používají stejný klíč. Změna poskytovatele vypne automatický poslech. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Místní modely

Nejdřív si stáhněte soubory modelu. Lokální služby fungují odděleně od společnosti Opensky a mohou fungovat bez poplatků za internet nebo API po nastavení. Opensky se připojuje k místnímu počítači a nepřepíná na poskytovatele cloudů, pokud místní server selže. [Úplný místní návod k nastavení](../local.md)

- **Ollama** — Spusťte Ollama a vypněte jeho cloudové funkce. Stáhněte model podporující obrázky, vyberte ho v **Settings → Connection → Ollama** a nastavení uložte. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Na Macu či ve Windows načtěte v MonstarX Studio model podporující obrázky, například čtyřbitový Qwen4 35B-A3B. Sdílení po síti nechte vypnuté a po změně modelu stiskněte v Opensky **Refresh**. Pro obrázky vypněte ve Studiu 0.6.0 **Memory Saver**. `127.0.0.1:8080`
- **Whisper** — Následující příkazy sestaví whisper.cpp a stáhnou vícejazyčný model `base` (148 MB). Model `small` má 488 MB. Potřebujete Node.js 22.18 nebo novější, CMake, nástroje pro C++, curl a tar. Server byl vyzkoušen na Apple Silicon. Sestavení pro Windows a Linux je experimentální. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Nechte server běžet. V **Settings → Connection** vyberte Ollama, MonstarX Studio nebo Vercel AI Gateway a stiskněte **Refresh**. Vyčkejte na **Whisper ready**. Povolte mikrofon a vyzkoušejte příkaz k posunu. Pokud přepis odpovídá vestavěnému příkazu, Opensky přeskočí snímek obrazovky i obrazový model. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Tyto příkazy spusťte v naklonovaném repozitáři Studia. Soubory modelu mají přibližně 6,8 GB. Vyberte **MiniCPM Live** a stiskněte **Start listening**. Server dostává jednu sekundu zvuku a jeden JPEG i při tichu. Odpovídá textem. **Stop** ukončí relaci a v režimu **Memory Saver** uvolní model z paměti. Server v terminálu ukončíte stiskem <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Odezva a architektura

Opensky se přímo zabývá rozpoznatelnými místními rozkazy. Pro jiné požadavky zachytí obrazovku, když vybrané připojení potřebuje obraz. V inženýrském článku je vysvětleno rozhodnutí o snímku obrazovky, proč se zdálo, že několik modelů chybí stejnou kontrolní skříňku a jak byly provedeny živé audio a video testy. [Uvnitř Opensky.](https://saadkamal.github.io/opensky/inside-opensky/)

Na simulované ploše se uprostřed hlasového záznamu změnilo pozadí z modrého na červené. Gemini Live ve všech osmi pokusech odpovědělo „červené“, čtyřikrát u každého modelu. Časy jsou mediány skutečných volání API se syntetickou řečí. Připojení probíhá jednou za relaci. Druhý čas začíná na konci řeči a končí požadavkem na první akci před kliknutím nebo stiskem klávesy.

| Živý model | Připojení v sekundách | Konec řeči do akce v sekundách |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google u Gemini Live povoluje jeden snímek za sekundu. V tomto testu přišel první požadavek na akci až po konci řeči. Skydive měří čas od zobrazení nové informace do kliknutí, takže výsledky nejsou přímo srovnatelné. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video omezení](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Zkušební metoda a údaje](../latency.md)

S již načteným Whisper na M3 Max s 48 GB paměti trvalo odeslání požadavku na posun od konce řeči 369 ms a při opakování 309 ms. Ani jednou se nepořizoval snímek obrazovky. Při 20 pokusech s příkazem `label` a otevřenou lištou na Apple Silicon byl medián 7,7 ms a 95. percentil 10,1 ms do aktualizace překryvu před překreslením displeje.

Níže uvedené testy požádali modely vidění, aby ukazovaly na sedm ovládacích prvků. Časování začíná s obrázkem v paměti a končí poté, co Opensky zkontroluje navrhovanou značku. Do výsledků se počítají i chybné pokusy.

| Model vidění | Medián v sekundách | Známky uvnitř cíle |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

V samostatném testu MiniCPM Live určil novou barvu ve všech šesti pokusech s již načteným modelem. Medián do textové odpovědi byl 1,31 s. Při jiném měření klesla nejvyšší naměřená spotřeba paměti serveru s **Memory Saver** z 11,47 na 9,89 GiB. [Lokální načasování a hodnocení modelů](../latency.md#local-models) · [Výsledky suroviny](../benchmarks/)

## Náklady

Opensky je zdarma. Vestavěné příkazy a místní modely nemají poplatky za API. ChatGPT čerpá váš limit v Codexu. Odhady v amerických dolarech počítají s 30 šestisekundovými hlasovými příkazy za hodinu, jednou akcí a následným požadavkem na příkaz a novou relací po každých třech příkazech.

| Spojení | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minut sdílení na hodinu | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minut sdílení na hodinu | $3.08 | $15.39 | $24.63 |

Oba řádky Gemini Live počítají se stejnými 30 příkazy. Účtovaná částka se mění podle toho, jak dlouho zůstává zapnuté sdílení mikrofonu a obrazovky mezi příkazy. [Ceny a předpoklady](../costs.md)

## Řešení potíží a ochrana soukromí

- Pokud se pruh neotvírá, zkontrolujte klávesovní zkratku pomocí nabídky na nádobí. Hyprland může zachytit výchozí klíče. Následujte průvodce Omarchy a zkontrolujte zkratku zastavení před delegováním desktopových akcí. [Linuxový průvodce](../linux.md)
- Pokud kliknutí, písemné zadávání nebo zachycení selhávají, zkontrolujte oprávnění na macOS a požadované stolní nástroje na Linuxu. Zkoušejte proti prázdnému dokumentu a zkontrolujte nastavení ukazatele, pokud používáte rozměrování zobrazení. Na Linuxu může Opensky během úkolu zaznamenat pohyb ukazatele, ale nemůže spolehlivě detekovat, kdy začnete psát.
- Pokud je seznam modelů prázdný, spusťte místní server a stiskněte **Refresh**. Pokud vidíte **Text only**, zkontrolujte Whisper a oprávnění k mikrofonu. U MiniCPM uvolněte paměť obsazenou dalšími velkými modely a vyčkejte na první načtení.
- Poskytovatelé cloudu mohou v závislosti na připojení přijímat snímky obrazovky, zvuk nebo transkripce. Místní služby používají zpětné adresy. Další software na počítači by mohl předstírat místní server, a zastavený proces MiniCPM může zanechat dočasné mediální soubory. [Bezpečnost a soukromí](../../SECURITY.md)

<a name="build-from-source"></a>

## Sestavení ze zdrojového kódu

Použijte Node.js 24 a npm. Na Linuxu nejdřív nainštalujte nástroje. [Linuxový průvodce](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Velitelství | Účelem |
| --- | --- |
| `npm run check` | Zkontrolujte formátování a běžte offline testy. |
| `npm run smoke` | Začněte izolovaný grafický test s syntetickými daty obrazovky a žádné modelové hovory. |
| `npm run test:gemini` | Měřte žádost Gemini Live pomocí simulovaného pracovního stolu. Může se použít poplatek za API. [Pokyny k zkoušce](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Zkoušejte místní model s vzorky obrazovky. [Místní referenční hodnoty](../latency.md#local-models) |
| `npm run pack` | Vytvořte a zkontrolujte nevybalenou aplikaci pro aktuální operační systém. |
| `npm run dist` | Vytvořte instalatory a archivy pro cílový systém. |

Při hlášení chyby zahrněte svůj operační systém, vstup, který jste vyzkoušeli a co se stalo. V příspěvkovém průvodci se vysvětlují stůlové ovladače, rozpoznávání příkazů, modelové sezení a kontroly propuštění. [Zprávy o problému](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Příspěvkový průvodce](../../CONTRIBUTING.md)

## Licence

Licence MIT dovoluje Opensky používat, upravovat a vytvářet odvozené verze. Nepotřebujete účet Opensky ani soukromý server. Služby a modely třetích stran mají vlastní podmínky. [MIT](../../LICENSE) · [Referenční úvěry](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
