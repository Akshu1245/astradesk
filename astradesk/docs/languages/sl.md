[← Jeziki](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · slovenščina

Upravljaj računalnik z glasom ali s pisnimi ukazi. Opensky je poskusna odprtokodna alternativa, ki jo je navdihnil projekt [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Prosi Opensky, naj ti med videoklicem pokaže gumb za izklop mikrofona ali prenese sliko s prstani. V sistemih macOS, Windows in Linux lahko odpira aplikacije, klika, tipka in dela v več oknih. Projekt se je začel kot poskus ugotoviti, kako blizu hitrosti predstavitve Skydive lahko pridejo javni API-ji. Aplikacija, preizkusi in namestitveni paketi so nastali z GPT-6.3 Astra v Codexu. Model za svoje zahteve izbereš sam. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Prenos in namestitev

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Gradnja iz izvorne kode](#build-from-source)

| Platforma | Prenesite | Vgradnja |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Na Macu povleci Opensky iz datoteke DMG v mapo **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | V sistemu Windows zaženi `Setup.exe`. Za prenosni ZIP, izvleči celoten map in zagnati `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — V Linuxu namesti orodja, razširi arhiv in zaženi `./opensky`. [Vodnik za Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Preveri posodobitve v **Settings → Preferences → Check for Updates** ali v sistemski vrstici. Omogočiš lahko dnevno preverjanje na GitHubu. Namestitev iz aplikacije deluje v macOS in z Linux AppImage. Arhiv `tar.gz` posodobi ročno.

Datoteke za macOS in Windows so digitalno podpisane. Apple je preveril aplikacijo za Mac in sliko diska s svojo storitvijo notarizacije. Na Linuxu namestite spodnje orodje X11 ali sledite Omarchyju za eksperimentalno podporo Hyprland s enim aktivnim zaslonom. Drugi Waylandski računalniki niso podprti. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Predstavitev

[![Opensky nakupovanje z glasom na Linuxu](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

V predstavitvi Opensky v trgovini JB Hi-Fi najde rožnati Instax Mini 13, odpre oceno in na zahtevo doda fotoaparat v košarico. Posnetek je nastal v Linuxu s ChatGPT in GPT-6.3 Astra v načinu Fast. Izvajanje je trajalo 73 sekund. Iz 33-sekundnega posnetka so izrezani premori, dodana pa sta sintetični glas in glasba. [Ogled s podnapisi](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga predstavitev · 3:40 · 2048 → LibreOffice → Excalidraw → ozadje namizja](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Druga predstavitev · 3:40 · 2048 → LibreOffice → Excalidraw → ozadje namizja](https://anilkumara9.github.io/astradesk/#stargazing)

## Prvi zagon

Brez računa izberi **Skip for now**, vpiši `label Živjo` in pritisni <kbd>Enter</kbd>. Prikaže se pozdrav.

1. **Connection** — Izberi ponudnika in model med nastavitvijo ali v **Settings**. Opensky lahko prepozna že nastavljenega ponudnika ali prijavo v ChatGPT prek Codexa. Brez nastavitev najprej ponudi Gemini 4 Live. Za govor poišči **Voice** ali **Live audio + video**.
2. **Continue → Check all permissions** — Na Macu dovoli **Accessibility** in **Screen Recording**. Če sistem zahteva, znova odpri Opensky. Za govor dovoli **Microphone**. V Windowsu aplikacija ne more upravljati oken s povišanimi pravicami. V Linuxu preveri potrebna orodja.
3. **Start listening** / **Use text only** — Izberi glas ali besedilo. Nastavitve besedilnega modela shrani z **Save changes**. Ponudnik in model sta prikazana pod vnosnim poljem in ju lahko spremeniš v **Settings → Connection**.

Na Macu izberi **Settings → Permissions → Microphone → Allow**. Če si zavrnil dostop, dovoli Opensky v nastavitvah macOS pod **Privacy & Security → Microphone**. Zapri celotno aplikacijo in jo znova odpri.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Prikaži vrstico z bližnjico ali iz menija sistemske vrstice. Med delom se vrstica umakne. Če je bližnjica že zasedena, jo zamenjaj v **Preferences**.

> [!IMPORTANT]
> **Stop** — Končaj sejo v vrstici ali meniju sistemske vrstice. Gemini Live in MiniCPM Live delita zvok mikrofona in sliko glavnega zaslona tudi med tišino. MiniCPM obdeluje tok lokalno. **Listen automatically on launch** — Ko je ta možnost vklopljena, se deljenje začne takoj, ko odpreš Opensky. Zapri zasebna okna in spremljaj dejanja. [Zasebnost in tokovi podatkov](../../SECURITY.md)

<kbd>Esc</kbd> — Med opravilom pritisni enkrat za ustavitev in še enkrat v eni sekundi za skrivanje vrstice. V Omarchyju uporabi pravila za plavajoče okno in bližnjice iz vodnika. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Jezik in lokalni ukazi

**Settings → Connection → Language** — Izberite jezik za kratke glasovne ukaze in odgovore ali uporabite samodejno odkrivanje za izmenjavo jezikov. **Automatic** · [Gradnja iz izvorne kode](#build-from-source) · [Izbirnik jezikov](../screenshots/languages.png)

Vpiši te primere v vrstico, da jih izvedeš brez modela. `Pomakni se navzdol` · `Pomakni se navzgor` · `Odpri kalkulator` · `Odpri brskalnik`

Vpišite ukaz neposredno v vrstico, da preskočite model. Najprej prekinite živahno sejo, da končate zaslon in mikrofone. Za prvi preskus uporabite prazen dokument ali obračunljivo stran.

| Vrsta | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Odpri aplikacijo, ki je na voljo na računalniku. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Priklicite pod kazalnikom. |
| `click` · `type Hello` | Kliknite na kazalnik ali vpišite v aktivno aplikacijo. Pritisnite Enter, da predložite. |
| `press primary+a` · `select all` | Izberite vse z zapovedjo + A na Mac ali Ctrl + A na Windows in Linux. |
| `next tab` · `zoom in` · `bold the selection` | Uporabi bližnjice na tipkovnici. |
| `open downloads` | **Downloads** |
| `label Živjo` | Pokažite začasno oznako. |
| `screenshot` · `record 3` | Preskusno ploščo nadomestite s zaslonom ali shranite tiho WebM v mapi Movije ali videa. Posnetek podpira 1 do 15 sekund. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Daljše zahteve so odvisne od modela. Za govor offline uporabite večjezični šeput, ko podpira jezik. Šepkanje lahko napačno sliši govor in prepoznana ukaz lahko deluje takoj, zato ostani pri tipkovnici. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Vnesite zahtevo</td><td>Vprašaj glasno.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Izberite povezavo in model</td><td>Preverite dovoljenja za računalnik in mikrofon</td></tr>
</table>

Ti zasloni prikazujejo primerne podatke o sistemu macOS. Preverjanje dovoljenj se razlikuje glede na operacijski sistem. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Izbira povezave

**Settings → Connection** — Gemini Live je uporaben, če se zaslon spremeni, medtem ko govorite. Če je Codex že prijavljen na ChatGPT, lahko glasovni model uporabi dovoljenje za načrt brez ločenih kreditov API. Izberite lokalno možnost po prenosu modela za delo offline.

| Povezava | Kako to deluje in kaj potrebujete |
| --- | --- |
| ChatGPT · Codex | Po pauzi pošlje kratek glasovni klip in zaslon zaslona. Vstopite v ChatGPT in izberite govorni model. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Prenos avdio in posodobitev zaslona z uporabo privzetega modela spodaj. `gemini-4-live` · [Google Gemini API ključ](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Prenos avdio in posodobitev zaslona prek OpenRouterja. Ključ potrebuje dostop v realnem času. `google/gemini-3.8-live` · [OpenRouter API ključ](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Ob začetku govorja pošlje zvok in zaslon, na koncu pa novo sliko, če se zaslon spremeni. Uporabite ključ OpenAI API z dostopom v realnem času. To se računa ločeno od ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Po potrebi pošlje besedilo in posnetek zaslona. Za glasovne ukaze uporabi lokalni Whisper. Privzeti model je v višjem cenovnem razredu. `google/gemini-4-neon-fast` · [Ključ API vrata](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Pošilja besedilno zahtevo ali glasovni klip z zaslonom zaslona. Izberite model, ki podpira slike in klice z orodji, in preverite podporo glasu, preden uporabite govor. `google/gemini-4-neon` · [Katalog vzorcev](https://openrouter.ai/models) |
| Ollama | Uporablja nameščen lokalni model videnja. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Uporablja model videnja, naložen v aplikaciji Studio na tem računalniku. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperimentalni lokalni mikrofon in zaslon. Odgovori v besedilu brez drugega modela ali API ključa. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky drži Codex pripravljen med prošnjami. Z podprtimi modeli, kot je GPT-6.3 Astra, hitrejše nastavitve skrajšajo pauzo, ki konča ukaz, od 360 do 260 ms in lahko uporabite več od vašega dovoljenja. Za daljše pauze v stališčih uporabite privzete nastavitve Kodeksa. Neuspešna prošnja ne prehaja na plačano računovodsko opremo API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Začnite deliti z nadzorom mikrofona. Stop konča oba potoka. V načinu besedila se pošljejo slike na zahtevo in odgovori se prikazujejo v vrstici.
- **OpenAI Realtime** — Izberite ali vnesite identifikacijsko številko. Prihranjeni model ima prednost pred spremenljivko okolja. `OPENSKY_MODEL`
- **Vercel AI Gateway** — V **Settings → Connection** prilepi ključ API in izberi model s podporo za slike in klice orodij. Za govor zaženi Whisper in klikni **Refresh**. Zvok ostane v računalniku. Vercel in izbrani ponudnik prejmeta prepis in posnetke zaslona, ko je potreben model. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Prilepi ključ API v **Settings** ali pred zagonom nastavi okoljsko spremenljivko. Obe povezavi z OpenRouter uporabljata isti ključ. Menjava ponudnika izklopi samodejno poslušanje. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokalni modeli

Najprej prenesite datoteke. Lokalne storitve delujejo ločeno od Opensky in lahko delujejo brez internetnih ali API pristojbin po nastavitvi. Opensky se povezuje z lokalnim računalnikom in ne preide na ponudnika oblaka, če lokalni strežnik ne uspe. [Popoln lokalni vodnik za nastavitve](../local.md)

- **Ollama** — Zaženi Ollama in izklopi funkcije v oblaku. Prenesi model, ki sprejema slike. Izberi ga v **Settings → Connection → Ollama** in shrani. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — V MonstarX Studio na Macu ali Windowsu naloži model, ki sprejema slike, na primer 4-bitni Qwen4 35B-A3B. Pusti skupno rabo v omrežju izklopljeno. Po menjavi modela v Openskyju klikni **Refresh**. V Studiu 0.6.0 za slike izklopi **Memory Saver**. `127.0.0.1:8080`
- **Whisper** — Spodnji ukazi zgradijo whisper.cpp in prenesejo večjezični model `base` (148 MB). Model `small` zavzame 488 MB. Potrebuješ Node.js 22.18 ali novejši, CMake, orodja C++, curl in tar. Strežnik je bil preizkušen na Apple Siliconu. Različice za Windows in Linux so poskusne. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Pusti strežnik delovati. V **Settings → Connection** izberi Ollama, MonstarX Studio ali Vercel AI Gateway in klikni **Refresh**. Preveri, ali piše **Whisper ready**. Dovoli mikrofon in poskusi ukaz za pomik. Če se prepis ujema z vgrajenim ukazom, Opensky preskoči posnetek zaslona in slikovni model. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Zaženi spodnje ukaze v kloniranem repozitoriju Studio. Datoteke modela zavzamejo približno 6,8 GB. Izberi **MiniCPM Live** in pritisni **Start listening**. Strežnik prejema po eno sekundo zvoka in eno sliko JPEG, tudi med tišino. Odgovarja v besedilu. **Stop** konča sejo in v načinu **Memory Saver** sprosti pomnilnik modela. Ustavi strežnik v terminalu s tipkama <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Zakasnitev in arhitektura

Opensky se neposredno ukvarja z lokalnimi ukazi. Za druge zahteve zajema zaslon, ko izbrana povezava potrebuje sliko. Inženirski članek pojasnjuje odločitev o zaslonu, zakaj se je zdelo, da je več modelov pogrešalo isto potrditveno škatlo in kako so se izvajali tekoči zvočni in video testi. [V notranjosti Openskyja](https://saadkamal.github.io/opensky/inside-opensky/)

V simuliranem namizju se je ozadje sredi glasovnega posnetka spremenilo iz modrega v rdeče. Gemini Live je v vseh osmih poskusih odgovoril »rdeče«, po štiri poskuse na model. Časi so mediane resničnih klicev API s sintetičnim govorom. Povezava se vzpostavi enkrat na sejo. Drugi čas meri od konca govora do prve zahteve za dejanje, pred klikom ali pritiskom tipke.

| Živ model | Povezava v sekundah | Konec govora v akcijo v sekundah |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google omejuje video Gemini Live na eno sličico na sekundo. V preizkusih je prva zahteva za dejanje prispela po koncu govora. Skydive meri čas med prikazom novih informacij in klikom, zato rezultati niso neposredno primerljivi. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Omejitev videa](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metod testiranja in podatki](../latency.md)

Z že naloženim Whisperjem na M3 Maxu z 48 GB pomnilnika je bilo od konca govora do zahteve za pomik 369 ms in ob ponovitvi 309 ms. Posnetek zaslona ni bil potreben. V 20 poskusih z `label` na Apple Siliconu in odprto vrstico je bila mediana 7,7 ms in 95. percentil 10,1 ms do posodobitve prekrivnega sloja pred osvežitvijo zaslona.

V spodnjih preizkusih so modelih videnja zahtevali, da kažejo na sedem kontrolnih ovir. Časovanje se začne s sliko v spomini in se konča, ko Opensky preveri predlagano znamko. V rezultatih so zajeti tudi zgrešeni poskusi.

| Model videnja | Mediana v sekundah | Znaki znotraj cilja |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

V drugem preizkusu je MiniCPM Live prepoznal novo barvo v vseh šestih poskusih z že naloženim modelom. Mediana časa do besedilnega odgovora je bila 1,31 s. V ločeni seji je **Memory Saver** zmanjšal najvišjo izmerjeno porabo pomnilnika strežnika z 11,47 na 9,89 GiB. [Lokalni časovni okvir in ocena modelov](../latency.md#local-models) · [Surovi rezultati](../benchmarks/)

## Stroški

Opensky je brezplačen. Vgrajeni ukazi in lokalni modeli nimajo stroškov API. ChatGPT porablja tvojo kvoto za Codex. Ocene v ameriških dolarjih predpostavljajo 30 šestsekundnih glasovnih ukazov na uro, eno dejanje in nadaljnjo zahtevo na ukaz ter novo sejo vsake tri ukaze.

| Povezava | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minut delitve na uro | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minut delitve na uro | $3.08 | $15.39 | $24.63 |

Obe vrstici za Gemini Live vključujeta istih 30 ukazov. Strošek je odvisen od tega, koliko časa med ukazi še deliš mikrofon in zaslon. [Cene in predpostavke](../costs.md)

## Odpravljanje težav in zasebnost

- Če se traka ne odpre, preverite bližnjico tipkovnice z menijem na posodišču. Hyprland lahko preskrbi privzete ključe. Sledite vodniku Omarchyja in preizkusite bližnjico zaustavitev, preden delegirate dejanja na delovnem mestu. [Vodnik za Linux](../linux.md)
- Če klik, vpis ali snemanje ne uspejo, preverite dovoljenja v sistemu macOS in potrebnih orodjih za računalnik v sistemu Linux. Preskusite proti praznemu dokumentu in preverite uskladitev kazalnika, če uporabljate merjenje prikaza. Na Linuxu lahko Opensky opazi gibanje pokazatelja med opravljanjem naloge, vendar ne more zanesljivo opaziti, ko začnete vpisati.
- Če je seznam modelov prazen, zaženi lokalni strežnik in klikni **Refresh**. Če vidiš **Text only**, preveri Whisper in dovoljenje za mikrofon. Za MiniCPM sprosti pomnilnik drugih velikih modelov in počakaj na prvo nalaganje.
- Ponudniki v oblaku lahko prejmejo zaslone, zvoke ali transkripte, odvisno od povezave. Lokalne storitve uporabljajo naslove za vračanje. Druga programska oprema na računalniku bi lahko pretvarjala lokalni strežnik, ustavljen proces MiniCPM pa bi lahko zapustil začasne medijske datoteke. [Varnost in zasebnost](../../SECURITY.md)

<a name="build-from-source"></a>

## Gradnja iz izvorne kode

Uporabite Node.js 24 in npm. Na Linuxu najprej namestite orodja. [Vodnik za Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Poveljstvo. | Namen |
| --- | --- |
| `npm run check` | Preverite oblikovanje in opravite teste offline. |
| `npm run smoke` | Začnite izoliran grafični test z sintetičnimi podatki o zaslonu in brez modelnih klicev. |
| `npm run test:gemini` | Izmeri zahtevo Gemini Live z simuliranim računalnikom. Uporabljajo se lahko pristojbine za API. [Navodila za preskus](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Poskusite lokalni model z vzorci zaslonov. [Lokalni referenčni vrednosti](../latency.md#local-models) |
| `npm run pack` | Ustvarite in preverite odprto aplikacijo za trenutni operacijski sistem. |
| `npm run dist` | Izgradite namestnike in arhive za ciljni sistem. |

Pri poročanju o napaki vključite operacijski sistem, vnos, ki ste ga poskusili in kaj se je zgodilo. Priročnik, ki prispeva, pojasnjuje zastopne pogone, prepoznavanje ukazov, modelne seje in preverjanje izpustov. [Poročaj o zadevi](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Priročnik prispevkov](../../CONTRIBUTING.md)

## Licenca

Licenca MIT dovoljuje uporabo, spreminjanje in izdelavo lastnih različic Openskyja. Ne potrebuješ računa Opensky ali zasebnega strežnika. Storitve in modeli drugih ponudnikov imajo lastne pogoje. [MIT](../../LICENSE) · [Referenčne kredite](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
