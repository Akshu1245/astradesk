[← Kalbos](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · lietuvių

Valdykite kompiuterį balsu arba rašytinėmis komandomis. „Opensky“ – eksperimentinė atvirojo kodo alternatyva, įkvėpta projekto „[OpenAI Skydive](https://openai.com/index/meet-skydive/)“.

Paprašykite „Opensky“ parodyti, kur vaizdo skambutyje nutildyti mikrofoną, arba atsisiųsti paveikslėlį su žiedais. „macOS“, „Windows“ ir „Linux“ sistemose programa gali atverti programas, spustelėti, įvesti tekstą ir dirbti keliuose languose. Projektas prasidėjo nuo bandymo išsiaiškinti, ar viešosios API leidžia priartėti prie „Skydive“ demonstracijos spartos. Programa, testai ir paketai sukurti naudojant „GPT-6.3 Astra“ programoje „Codex“. Modelį savo užklausoms pasirenkate patys. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Atsisiuntimas ir diegimas

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Kompiliavimas iš pirminio kodo](#build-from-source)

| Platforma | Atsisiųsti | Įstatymas |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | „Mac“ kompiuteryje atverkite DMG failą ir nuvilkite „Opensky“ į aplanką **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | „Windows“ sistemoje paleiskite `Setup.exe`. Jei norite naudoti nešiojamą ZIP adresą, ištraukite visą laptą ir paleiskite `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — „Linux“ sistemoje įdiekite reikiamus įrankius, išpakuokite archyvą ir paleiskite `./opensky`. [Linux vadovas](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Naujinių ieškokite per **Settings → Preferences → Check for Updates** arba sistemos dėkle. Galite įjungti kasdienę patikrą „GitHub“. Programa naujinius diegia „macOS“ ir „Linux“ naudojant „AppImage“. Archyvą `tar.gz` atnaujinkite rankiniu būdu.

„macOS“ ir „Windows“ atsisiuntimo failai pasirašyti skaitmeniniu parašu. „Apple“ savo notarizavimo paslauga patikrino programą ir disko atvaizdą. Linux sistemoje įdiegkite žemiau pateiktą X11 įrankį arba sekite Omarchy vadovą, norėdami išbandyti Hyprland palaikymą vienu aktyviu ekranu. Kiti "Wayland" kompiuteriai nėra palaikomi. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstracija

[!["Opensky" prekyba balsais "Linux"](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

Demonstracijoje „Opensky“ randa rožinį „Instax Mini 13“ parduotuvėje „JB Hi-Fi“, atveria apžvalgą ir paprašytas įdeda fotoaparatą į krepšelį. Įrašas padarytas „Linux“ sistemoje su „ChatGPT“ ir „GPT-6.3 Astra“ režimu **Fast**. Vykdymas truko 73 sekundes. 33 sekundžių klipe iškirptos pauzės, pridėtas sintetinis balsas ir muzika. [Žiūrėti su subtitrais](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Antroji demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → darbalaukio fonas](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Antroji demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → darbalaukio fonas](https://anilkumara9.github.io/astradesk/#stargazing)

## Pirmasis paleidimas

Jei norite išbandyti be paskyros, pasirinkite **Skip for now**, įrašykite `label Labas` ir paspauskite <kbd>Enter</kbd>. Ekrane trumpam pasirodys pasisveikinimas.

1. **Connection** — Pasirinkite teikėją ir modelį per pirminę sąranką arba skiltyje **Settings**. „Opensky“ gali aptikti esamą teikėją arba „ChatGPT“ prisijungimą per „Codex“. Nesant nustatymų, pirmiausia siūlomas „Gemini 4 Live“. Jei norite kalbėti, ieškokite **Voice** arba **Live audio + video**.
2. **Continue → Check all permissions** — „Mac“ kompiuteryje suteikite **Accessibility** ir **Screen Recording** leidimus. Jei sistema prašo, atverkite „Opensky“ iš naujo. Kalbai leiskite naudoti **Microphone**. „Windows“ sistemoje programa nevaldo langų su padidintomis teisėmis. „Linux“ sistemoje ji tikrina įrankius.
3. **Start listening** / **Use text only** — Pasirinkite balsą arba tekstą. Tekstinio modelio nustatymus išsaugokite mygtuku **Save changes**. Teikėjas ir modelis rodomi po įvesties laukeliu ir keičiami skiltyje **Settings → Connection**.

„Mac“ kompiuteryje pasirinkite **Settings → Permissions → Microphone → Allow**. Jei anksčiau nesuteikėte prieigos, leiskite naudoti mikrofoną per „macOS“ nuostatas **Privacy & Security → Microphone**. Visiškai užverkite „Opensky“ ir paleiskite iš naujo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Juostą atverkite klavišų deriniu arba sistemos dėklo meniu. Kol „Opensky“ dirba, juosta pasitraukia. Jei derinį naudoja kita programa, pakeiskite jį skiltyje **Preferences**.

> [!IMPORTANT]
> **Stop** — Užbaikite seansą iš juostos arba sistemos dėklo meniu. „Gemini Live“ ir „MiniCPM Live“ perduoda mikrofono garsą ir pagrindinio ekrano vaizdą net tylos metu. „MiniCPM“ srautą apdoroja vietoje. **Listen automatically on launch** — Įjungus šį nustatymą bendrinimas prasideda vos paleidus „Opensky“. Užverkite langus su privačiais duomenimis ir stebėkite veiksmus. [Privatumas ir duomenų srautai](../../SECURITY.md)

<kbd>Esc</kbd> — Paspaudę kartą sustabdysite vykdomą užduotį, o paspaudę dar kartą per sekundę paslėpsite juostą. „Omarchy“ naudokite vadove pateiktas slankiojo lango taisykles ir derinius. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Kalba ir vietinės komandos

**Settings → Connection → Language** — Pasirinkite savo kalbą, kad galėtumėte gauti trumpus balso nurodymus ir atsakymus, arba pakeiskite automatinį atpažinimą, kad galėtumėte keistis kalbomis. **Automatic** · [Kompiliavimas iš pirminio kodo](#build-from-source) · [Kalbos atrankas](../screenshots/languages.png)

Įrašykite šiuos pavyzdžius į juostą, kad juos įvykdytumėte be modelio. `Slink žemyn` · `Slink aukštyn` · `Atidaryk skaičiuotuvą` · `Atidaryk naršyklę`

Įrašykite įsakymą tiesiai į juostą, kad nepaliktumėte modelio. Pirmiausia sustabdykite bet kokią gyvą sesiją, kad baigtumėte ekraną ir mikrofono srautus. Per pirmąjį bandymą naudokite tuštą dokumentą arba lankomą puslapį.

| Tipas | Rezultatas |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Atidarykite kompiuteryje prieinamą programą. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Skelbkitės po nukreipėlio. |
| `click` · `type Hello` | Paspauskite nuorodą arba įrašykite į aktyvią programą. Paslaikyti spustelėkite įvesti. |
| `press primary+a` · `select all` | Pasirinkite visus "Command+A" "Mac" arba "Ctrl+A" "Windows" ir "Linux". |
| `next tab` · `zoom in` · `bold the selection` | Naudokitės programos klaviatūros perjungimo maršrutais. |
| `open downloads` | **Downloads** |
| `label Labas` | Parodyk laikiną etiketę. |
| `screenshot` · `record 3` | Pasikonsultavimo lentelę pakeiskite ekrano nuotrauka arba įrašykite tylių "WebM" filmuose ar vaizdo įrašuose. Įrašymas - nuo 1 iki 15 sekundžių. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Ilgesni prašymai priklauso nuo modelio. Naudokite daugiakalbį "Whisper", kai jis palaiko kalbą. Šlapimas gali klaidingai išgirsti kalbą ir pripažintas įsakymas gali veikti iš karto, todėl likite ant klaviatūros. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Įrašykite prašymą</td><td>Paklausyk garsiai.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Pasirinkite ryšį ir modelį</td><td>Patikrinkite kompiuterio ir mikrofono leidimus</td></tr>
</table>

Šie ekraniniai nuotraukos rodo pavyzdinius duomenis apie "macOS". Leidimų patikrinimai skiriasi priklausomai nuo operacinės sistemos. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Ryšio pasirinkimas

**Settings → Connection** — "Gemini Live" yra naudinga, kai kalbant ekranas keičiasi. Jei "Codex" jau yra prisijungęs prie "ChatGPT", balso modelis gali pasinaudoti plano asignavimu be atskirų API kreditų. Pasirinkite vietinį variantą po atsisiuntimo modelio, kad veiktumėte ne internetu.

| Susisiekimas | Kaip tai veikia ir ko jums reikia |
| --- | --- |
| ChatGPT · Codex | Po pauzės siunčia trumpą balso klipą ir ekraną. Prisijunkite prie "ChatGPT" ir pasirinkite kalbėjimui tinkamą modelį. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Ištraukite garso ir ekrano atnaujinimus naudojant žemiau pateiktą numatomą modelį. `gemini-4-live` · [Google Gemini API raktas](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Ištraukia garso ir ekrano atnaujinimus per "OpenRouter". Svarbu pasiekti raktą realiu laiku. Šiuo metu jis yra alfa. `google/gemini-3.8-live` · [OpenRouter API raktas](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Ištraukia garso ir siunčia ekraną, kai prasideda kalbėtis, kartu su nauju paveikslu, jei ekranas pasikeičia. Naudokite OpenAI API raktą su realiu laiku prieiga. Ši sąskaita apmokestinama atskirai nuo ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Prireikus siunčia tekstą ir ekrano kopiją. Balso komandoms naudokite vietinį „Whisper“. Numatytajam modeliui taikomas aukštesnis tarifas. `google/gemini-4-neon-fast` · [Paslaugų API raktas](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Siųsta tekstinį prašymą arba balso klipą su ekrano nuotrauka. Pasirinkite modelį, kuris palaiko vaizdus ir prietaisų skambučius, ir prieš naudodami kalbą patikrinkite, ar palaiko balsą. `google/gemini-4-neon` · [Modelo katalogas](https://openrouter.ai/models) |
| Ollama | Naudojamas įrengtas vietinis regėjimo modelis. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Naudojasi šio kompiuterio "Studio" programoje įkrovtu matymo modeliu. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperimentinis vietinis mikrofonas ir ekrano srautas. Atsakymas tekste be antrojo modelio ar API raktos. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky tvarko Kodeksą tarp prašymų. Pagal remiamus modelius, tokius kaip GPT-6.3 Astra, greitesnės nustatymas trumpina pauzę, kuria baigiasi įsakymas, nuo 360 iki 260 ms ir gali naudoti daugiau jūsų leidimo. Jei frazų intervalai ilgesni, naudokite standartinius "Codex" nustatymus. Nesėkmingas prašymas nekeičia į mokamą API sąskaitą. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Pradėk dalintis su mikrofono valdikliu. Sustojimas baigia abu srautus. Teksto režimas siunčia nuotraukas, o atsakymai rodomi lentelėje.
- **OpenAI Realtime** — Pasirinkite arba įveskite modelio ID. Išsaugotas modelis turi pirmenybę už aplinkos kintamąjį. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Skiltyje **Settings → Connection** įklijuokite API raktą ir pasirinkite modelį, palaikantį vaizdus ir įrankių iškvietimą. Kalbai paleiskite „Whisper“ ir spustelėkite **Refresh**. Garsas lieka kompiuteryje. Kai prireikia modelio, „Vercel“ ir pasirinktas teikėjas gauna išrašą ir ekrano kopijas. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Įklijuokite API raktą skiltyje **Settings** arba prieš paleisdami nustatykite aplinkos kintamąjį. Abiem „OpenRouter“ parinktims naudojamas vienas raktas. Pakeitus teikėją automatinis klausymas išjungiamas. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Vietiniai modeliai

Pirmiausia atsisiųsk modelį. Vietinės paslaugos veikia atskirai nuo "Opensky" ir gali veikti be interneto ar API mokesčių po įrengimo. Opensky prisijungia prie vietinės mašinos ir nekelia prie debesų teikėjo, jei vietinis serveris nepavyksta. [Visiškas vietinis įrengimo vadovas](../local.md)

- **Ollama** — Paleiskite „Ollama“ ir išjunkite debesijos funkcijas. Atsisiųskite modelį, palaikantį vaizdus, pasirinkite jį skiltyje **Settings → Connection → Ollama** ir išsaugokite. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — „Mac“ arba „Windows“ kompiuteryje įkelkite į „MonstarX Studio“ vaizdus palaikantį modelį, pavyzdžiui, 4 bitų „Qwen4 35B-A3B“. Tinklo bendrinimą palikite išjungtą. Pakeitę modelį, „Opensky“ spustelėkite **Refresh**. „Studio“ 0.6.0 versijoje vaizdams reikia išjungti **Memory Saver**. `127.0.0.1:8080`
- **Whisper** — Toliau pateiktos komandos sukompiliuoja whisper.cpp ir atsisiunčia daugiakalbį `base` modelį (148 MB). Modelis `small` užima 488 MB. Reikia Node.js 22.18 arba naujesnės versijos, CMake, C++ įrankių, curl ir tar. Serveris išbandytas „Apple Silicon“. „Windows“ ir „Linux“ versijos eksperimentinės. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Palikite serverį veikiantį. Skiltyje **Settings → Connection** pasirinkite „Ollama“, „MonstarX Studio“ arba „Vercel AI Gateway“ ir spustelėkite **Refresh**. Palaukite užrašo **Whisper ready**. Suteikite mikrofono leidimą ir išbandykite slinkimo komandą. Jei išrašas atitinka integruotą komandą, ekrano kopija nedaroma ir vaizdo modelis nekviečiamas. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Šias komandas vykdykite klonuotoje „Studio“ saugykloje. Modelio failai užima apie 6,8 GB. Pasirinkite **MiniCPM Live** ir spustelėkite **Start listening**. Serveris gauna po vieną garso sekundę ir vieną JPEG net tylos metu. Atsakymai rodomi tekstu. **Stop** užbaigia seansą, o **Memory Saver** režimu modelis iškeliamas iš atminties. Sustabdykite serverį terminale paspausdami <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Delsa ir architektūra

Opensky tiesiogiai tvarko pripažintus vietinius komandus. Kitiems prašymams jis užfiksuoja ekraną, kai pasirinktam ryšiui reikalingas vaizdas. Inžinerijos straipsnyje paaiškinamas ekrano nuotraukos sprendimas, kodėl keli modeliai, kaip atrodė, praleido tą pačią patikrinimo dėžutę ir kaip buvo atliekami gyvi garso ir vaizdo bandymai. [Viduje Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Imituojamo darbalaukio fonas įpusėjus balso įrašui pasikeitė iš mėlyno į raudoną. „Gemini Live“ visus aštuonis kartus atsakė „raudona“, po keturis kartus kiekvienam modeliui. Lentelėje pateikiamos tikrų API užklausų su sintetiniu balsu laiko medianos. Prisijungiama kartą per seansą. Antras laikas skaičiuojamas nuo balso pabaigos iki pirmos veiksmo užklausos, prieš spustelėjant ar spaudžiant klavišą.

| Gyvi modelis | Susisiekimas per sekundes | Kalbos pabaiga iki veiksmo per sekundes |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

„Google“ riboja „Gemini Live“ vaizdą iki vieno kadro per sekundę. Bandymuose pirmoji veiksmo užklausa atėjo po kalbos. „Skydive“ matuoja laiką nuo naujos informacijos pasirodymo iki spustelėjimo, tad rezultatų negalima tiesiogiai palyginti. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video riba](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Bandymų metodas ir duomenys](../latency.md)

Naudojant jau įkeltą „Whisper“ ir M3 Max su 48 GB atminties, slinkimas nuo balso pabaigos iki veiksmo užklausos užtruko 369 ms, o kartojant 309 ms. Ekrano kopijų nereikėjo. Atvėrus juostą „Apple Silicon“ kompiuteryje, 20 `label` bandymų mediana iki žymos atnaujinimo buvo 7,7 ms, 95-asis procentilis 10,1 ms. Ekrano atnaujinimas į laiką neįtrauktas.

Žemiau pateikiami tyrimai paprašė regėjimo modelių nukreipti į septynias valdymo priemones. Laikas prasideda nuo nuotraukos atmintyje ir baigiasi po to, kai Opensky patikrins siūlomą ženklą. Į rezultatus įtraukti ir nesėkmingi bandymai.

| Žvilgsnio modelis | Medianas sekundėse | Žymais į tikslą |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Kitame bandyme įkeltas „MiniCPM Live“ visus šešis kartus atpažino naują spalvą. Atsakymo tekstu mediana buvo 1,31 s. Atskirame seanse **Memory Saver** sumažino didžiausią išmatuotą serverio atminties sąnaudą nuo 11,47 iki 9,89 GiB. [Vietiniai modelių laikrodžiai ir įvertinimas](../latency.md#local-models) · [Naujų rezultatų](../benchmarks/)

## Išlaidos

„Opensky“ nemokamas. Integruotos komandos ir vietiniai modeliai neturi API mokesčių. „ChatGPT“ naudoja „Codex“ kvotą. Skaičiuojant JAV doleriais daroma prielaida, kad per valandą vykdoma 30 šešių sekundžių balso komandų, kiekvienai tenka vienas veiksmas ir tolesnė užklausa, o naujas seansas pradedamas kas tris komandas.

| Susisiekimas | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minučių pasidalijimo per valandą | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minučių pasidalijimo per valandą | $3.08 | $15.39 | $24.63 |

Abiejose „Gemini Live“ eilutėse skaičiuojamos tos pačios 30 komandų. Kaina priklauso nuo to, kiek laiko tarp komandų lieka įjungtas mikrofono ir ekrano bendrinimas. [Kainos ir prielaidos](../costs.md)

## Problemų sprendimas ir privatumas

- Jei juostelė nėra atidaroma, naudokite juostelės meniu, kad patikrintumėte klaviatūros perjungimą. Hyprlandas gali užfiksuoti privalomus raktus. Sekite Omarchy vadovą ir išbandykite sustabdymo perjungimą prieš deleguojant darbotvarkinius veiksmus. [Linux vadovas](../linux.md)
- Jei klikai, spausdinimas ar užfiksuoti nepavyksta, patikrinkite leidimus "macOS" ir reikiamus "Linux" darbotvarkinio įrankius. Bandykite prieš tuščią dokumentą ir patikrinkite nuorodų nukreipimą, jei naudojate ekraną. Linux sistemoje Opensky gali pastebėti žymės judėjimą užduočių metu, tačiau negali patikimai pastebėti, kai pradedate rašyti.
- Jei modelių sąrašas tuščias, paleiskite vietinį serverį ir spustelėkite **Refresh**. Jei matote **Text only**, patikrinkite „Whisper“ ir mikrofono leidimą. Jei naudojate „MiniCPM“, atlaisvinkite kitų didelių modelių atmintį ir palaukite, kol jis bus įkeltas.
- Mėnulio paslaugų teikėjai gali gauti ekrano nuotraukas, garso ar transkripcijas, priklausomai nuo ryšio. Vietinės tarnybos naudoja "loopback" adresus. Kitos kompiuterio programinės įrangos gali paversti vietinį serverį, o sustabdytas MiniCPM procesas gali palikti laikinus žiniasklaidos failus. [Saugumas ir privatumas](../../SECURITY.md)

<a name="build-from-source"></a>

## Kompiliavimas iš pirminio kodo

Naudokite Node.js 24 ir npm. "Linux" programėje pirmiausia įdiegtumėte kompiuterio įrankius. [Linux vadovas](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komanda | Galutinis tikslas |
| --- | --- |
| `npm run check` | Patikrinkite formatą ir paleiskite bandymus ne internetu. |
| `npm run smoke` | Pradėkite atskirtą grafinį testą su sintetiniais ekrano duomenimis ir be modelio skambučių. |
| `npm run test:gemini` | Išmatuokite "Gemini Live" prašymą, naudodami simuliuotą darbinį kompiuterį. Gali būti taikomi API mokesčiai. [Bandymų instrukcijos](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Išbandykite vietinį modelį su pavyzdinių ekrano nuotraukomis. [Vietiniai lyginamieji rodikliai](../latency.md#local-models) |
| `npm run pack` | Sukurkite ir patikrinkite nepakeptą programą dabartinei operacinės sistemai. |
| `npm run dist` | Sukurkite taikomosios sistemos įrenginius ir archyvus. |

Kai pranešate apie klaidą, įtraukite savo operacinę sistemą, bandytą įvedimą ir tai, kas atsitiko. Dalyvaujantis vadovas paaiškina stafo valdiklius, komandų atpažinimą, modelių sesijas ir išleidimo patikrinimus. [Pranešimas apie problemą](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Dalyvaujantis vadovas](../../CONTRIBUTING.md)

## Licencija

MIT licencija leidžia naudoti, keisti ir kurti savo „Opensky“ versijas. „Opensky“ paskyros ar privataus serverio nereikia. Trečiųjų šalių paslaugoms ir modeliams taikomos jų sąlygos. [MIT](../../LICENSE) · [Bendrosios vertės kreditai](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
