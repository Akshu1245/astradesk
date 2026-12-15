[← Keeled](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Eesti

Opensky abil saad arvutit juhtida nii hääle kui ka kirjalike käskudega. See on eksperimentaalne avatud lähtekoodiga alternatiiv, mis sai inspiratsiooni projektist [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Palu Opensky'l osutada videokõne vaigistusnupule või laadida alla rõngastega pilt. Rakendus avab programme, klõpsab, sisestab teksti ja töötab mitmes aknas macOS-is, Windowsis ja Linuxis. Projekt algas katsena uurida, kas avalike API-dega saab saavutada Skydive'i demole lähedase kiiruse. Rakendus, testid ja paketid valmisid [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) abil Codexis. Oma päringute mudeli valid ise.

[Allalaadimine](#install) · [Alustamine](#start) · [Kohalikud käsud](#commands) · [Ühendused ja mudelid](#models) · [Kasutamine võrguühenduseta](#local) · [Kui kiiresti Opensky reageerib?](#latency) · [Kulud](#cost) · [Käivitamine lähtekoodist](#build-from-source)

<a id="install"></a>

## Allalaadimine

macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Süsteem | Allalaadimine | Paigaldamine |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Macis ava DMG-fail ja lohista Opensky kausta **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Windowsis käivita `Setup.exe`. ZIP-faili puhul paki kogu kaust lahti ja ava `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** · `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage` · **tar.gz** · Linuxis paigalda vajalikud tööriistad, paki arhiiv lahti ja käivita `./opensky`. |

Maci ja Windowsi failid on digiallkirjastatud. Apple on Maci rakenduse ja kettatõmmise kontrollinud ja kinnitanud. X11 vajab tööriista `xdotool`. Hyprlandi tugi on katseline ja korraga saab kasutada üht ekraani. [Omarchy / Hyprland](../linux.md)

Windowsis, Macis ja Linuxi AppImage’is vali süsteemisalvest või menüüst **Settings → Preferences** valik **Check for Updates**. Soovi korral kontrollib Opensky GitHubi iga päev. Arhiivi tar.gz uuenda käsitsi.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Macis vali **Settings → Permissions → Microphone → Allow**. Kui oled loa juba keelanud, luba Opensky menüüs **Privacy & Security → Microphone**, sulge rakendus ja ava see uuesti.

## Ostlemine häälkäskudega

Demos leiab Opensky JB Hi-Fi poest roosa Instax Mini 13 kaamera, avab arvustuse ja lisab kaamera soovi korral ostukorvi. Salvestus tehti Linuxis ChatGPT ja GPT-6.3 Astra režiimiga Fast. Tegelik katse kestis 73 sekundit. 33-sekundilisest klipist lõigati pausid välja ning lisati sünteetiline jutustus ja muusika.

[![Vaata subtiitritega](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Vaata subtiitritega · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="start"></a>

## Alustamine

Kontota proovimiseks vali **Skip for now**, kirjuta `label Tere` ja vajuta klahvi <kbd>Enter</kbd>. Ekraanile ilmub korraks tervitus.

1. **Settings → Connection**. Google AI Studio võtmega on esimene valik Gemini 4 Live. Opensky tunneb ära ka Codexi kaudu loodud ChatGPT seansi. Hääle jaoks otsi märget **Voice** või **Live audio + video**.
2. **Continue → Check all permissions**. Kontrolli jaotises **Permissions** õigusi **Desktop control** (Macis **Accessibility**) ja **Screen capture**. Valikut **Microphone** vajad ainult hääljuhtimiseks. Pilveteenused võivad saada ekraanipilte ja mikrofonist heli. Macis ava rakendus vajaduse korral uuesti. Windowsis ei saa juhtida administraatori õigustega aknaid. Linuxis kontrollib rakendus vajalikke tööriistu.
3. **Start listening** / **Use text only**. Vali hääl või tekst. Tekstimudeli puhul vajuta **Save changes**. Teenusepakkuja ja mudel kuvatakse sisestusvälja all.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show Opensky** · **Preferences**. Ava käsuriba kiirklahviga või süsteemisalvest. Toimingu ajaks liigub riba eest ära. Kiirklahvi näed eelistustes.

> [!IMPORTANT]
> Nupp **Stop** lõpetab seansi. Kui süsteemiülesed kiirklahvid toimivad, peidab kaks vajutust klahvile <kbd>Esc</kbd> ühe sekundi jooksul ka käsuriba.
>
> Gemini Live ja MiniCPM Live saavad heli ja põhiekraani pilti ka siis, kui sa ei räägi. MiniCPM töötleb neid kohapeal. Valikuga **Listen automatically on launch** algab jagamine käivitamisel. Sulge privaatsed aknad. [SECURITY.md](../../SECURITY.md)

### Opensky eesti keeles

Vali menüüs **Settings → Connection → Language** eesti keel ja proovi käsku `Keri alla`. Häälkäskude keeletugi sõltub mudelist. Keele vahetamiseks kasuta valikut **Automatic**. Võrguühenduseta kõnetuvastuseks paigalda mitmekeelne Whisper. [Whisper](../benchmarks/whisper.md)

`Keri alla` · `Keri üles` · `Ava kalkulaator` · `Ava brauser`

| Käsk | Hääljuhtimine |
| --- | --- |
| ![Käsk](../screenshots/command.png) | ![Hääljuhtimine](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Kohalikud käsud

Lõpeta jagamine nupuga **Stop**. Sisesta korraga üks käsk. Tuvastatud käsud täidetakse kohapeal, muud päringud võidakse saata teenusepakkujale.

| Käsk | Tulemus |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Avab kalkulaatori, failihalduri või brauseri. |
| `scroll down` · `scroll up 400` | Kerib hiirekursori all olevat sisu. |
| `click` · `type Hello` | Klõpsab kursori asukohas või kirjutab aktiivsesse aknasse „Hello“. |
| `press primary+a` | Valib kõik klahvidega ⌘A või Ctrl+A. |
| `label Look here` | Kuvab korraks sildi. |
| `screenshot` | Asendab lõikepuhvri sisu ekraanipildiga. |
| `record 3` | Salvestab kausta Videos või Movies helita WebM-video pikkusega 1–15 sekundit. |

Saad proovida ka neid ingliskeelseid käske. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="models"></a>

## Ühendused ja mudelid

| **Settings → Connection** | Juurdepääs ja mudel | Tööpõhimõte |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | Pausi järel saadab helilõigu ja ekraanipildi. Kasutab sinu ChatGPT paketi mahtu. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Edastab heli ja pilti. Tekstirežiimis saadab pilte ainult vajaduse korral. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Vajab reaalajaliidese juurdepääsu (alfa). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Helivoog ja ekraanipildid rääkimise ajal. Arveldatakse ChatGPT-st eraldi. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper töötleb heli kohapeal. Mudeli kasutamisel saadetakse tekst ja ekraanipilt. Vaikemudeli hind on kõrgem. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Vali pilte ja tööriistu toetav mudel. Heli jaoks otsi märget **Voice**. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Kohalik nägemismudel, soovi korral koos Whisperiga. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Kasutab Studios laaditud nägemismudelit. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Kohalik heli ja üks kaader sekundis. Vastab ainult tekstiga. |

**ChatGPT**. GPT-6.3 Astra puhul lühendavad **Fast** ja **Ultrafast** lõpuootust 360 millisekundilt 260-le ning võivad kulutada rohkem kasutusmahtu. Kui teed rääkides pause, vali **Use Codex settings**.

Sisesta võti menüüs **Settings** või määra enne käivitamist keskkonnamuutuja. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Kasutamine võrguühenduseta

**Ollama**. Keela pilvefunktsioonid, käivita Ollama ja laadi mudel alla. Seejärel vali see menüüs **Settings → Connection**.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Laadi Macis või Windowsis nägemismudel, keela võrgus jagamine ja vajuta Openskys **Refresh**. Studio 0.6.0 puhul lülita piltide jaoks **Memory Saver** välja. Uues lähtekoodis toetab 10 GB profiil sobivate Qwen4 kaaludega pilte. 5 GB profiil sobib tekstile.

**Whisper**. Mitmekeelne `base` (148 MB) vajab tööriistu Node.js 24, CMake, C++, curl ja tar. Katsetasin Studio skripte Apple Siliconil. Windowsi ja Linuxi tugi on katseline.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Jäta server tööle. Vajuta **Refresh** ja kontrolli, et näed teadet **Whisper ready**. Kohaliku käsu tuvastamisel mudelile ekraanipilti ei saadeta. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Käivita Studio kaustas MiniCPM-o 4.5 ilma Whisperi või teise mudelita. See vastab küsimustele ekraani kohta. Klõpsamiseks ja tippimiseks häälega kasuta nägemismudelit koos Whisperiga.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Kui kiiresti Opensky reageerib?

Vahetasin sünteetilise häälkäsu ajal sinise tausta punaseks. Kõik kaheksa API-katset, neli mudeli kohta, tuvastasid punase. Teine aeg on mediaan kõne lõpust esimese toimingutaotluseni enne klõpsu.

| Gemini Live | Ühendus | Kõne lõpp → toiming |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Ma ei leidnud kogu seanssi võimaldavat avalikku OpenAI API-t. Gemini Live võtab toimingute ajal vastu heli ja kuni ühe kaadri sekundis. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Minu 48 GB mäluga M3 Maxil kulus käsu „Scroll down“ lõpust kerimistaotluseni 369 ms ja uuesti proovides 309 ms. Whisper oli juba laaditud ja ekraanipilti polnud vaja. Seitsme juhtelemendi katses mõõtsin aega mälus olevast pildist märgi kontrollini, ka ebaõnnestumistel.

| Mudel | Mediaan | Tabamused |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Tuvastas värvimuutuse kõigil kuuel katsel. Tekstivastuse mediaan oli 1,31 s. Eraldi seansis vähendas Memory Saver suurimat mälukasutust 11,47-lt 9,89 GiB-ni.

[Arhitektuur](https://saadkamal.github.io/opensky/inside-opensky/) · [Mõõtmine](../latency.md) · [Algandmed](../benchmarks/)

<a id="cost"></a>

## Kulud

Rakendus on tasuta. Kohalikud käsud ja mudelid ei tekita API-kulu. Arvestasin tunnis 30 kuuesekundilise käsuga, igaühe kohta ühe toimingu ja järelpäringuga ning uue seansiga iga kolme käsu järel.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Gemini Live’i kahe rea vahel erineb vaid ekraani ja mikrofoni jagamise aeg. [Hinnad ja eeldused](../costs.md)

## Probleemide lahendamine

- Kui riba ei ilmu, vali **Show Opensky** ja kontrolli kiirklahvi. Hyprlandis seadista ka `opensky --stop`.
- Kui klõpsud ei tööta, proovi tavalist akent ja kontrolli jaotist **Permissions**. Macis ava rakendus pärast loa andmist uuesti.
- Kui nimekiri on tühi, käivita server, laadi nägemismudel ja vajuta **Refresh**.
- Kui töötab ainult tekst, kontrolli mudeli keeletuge ja valikut **Microphone**. Eesti keele jaoks kasuta Whisperi mudelit `base`, mitte `base.en`.

<a id="build-from-source"></a>

## Käivitamine lähtekoodist

Kasuta Node.js 24 ja npm-i. Linuxis paigalda esmalt töölaua tööriistad.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Käsk | Tulemus |
| --- | --- |
| `npm run check` | Kontrollib vormingut ja käivitab kohalikud testid. |
| `npm run smoke` | Testib kasutajaliidest tehisandmetega. |
| `npm run test:gemini` | Mõõdab API viivitust. Võib olla tasuline. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testib mudelit näidispiltidega. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Loovad rakenduse kausta või levitamiseks mõeldud paketid. |

## Kaastöö ja litsents

Vea korral lisa operatsioonisüsteem, käsk ja tulemus. Eemalda võtmed ja isikuandmed. [Teata veast](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

MIT-litsents lubab rakendust kasutada, muuta ja oma versiooni levitada. Opensky kontot pole vaja. Välistel teenustel ja mudelitel on oma tingimused. [MIT](../../LICENSE) · [Autorid](../../demo/README.md#credits)
