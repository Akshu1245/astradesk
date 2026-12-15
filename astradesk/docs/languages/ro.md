[← Limbi](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · română

Controlează calculatorul prin comenzi vocale sau scrise. Opensky este o alternativă experimentală cu sursă deschisă, inspirată de [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Cere-i lui Opensky să-ți arate butonul de dezactivare a microfonului într-un apel video sau să descarce imaginea cu inelele. Deschide aplicații, dă clic, tastează și lucrează în mai multe ferestre pe macOS, Windows și Linux. Proiectul a pornit ca un experiment pentru a afla cât de aproape pot ajunge API-urile publice de viteza demonstrației Skydive. Aplicația, testele și pachetele au fost realizate cu GPT-6.3 Astra în Codex. Tu alegi modelul care îți procesează cererile. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Descărcare și instalare

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Compilare din codul sursă](#build-from-source)

| Platforma | Descărcați | Instalarea |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Pe Mac, deschide fișierul DMG și trage Opensky în **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Pe Windows, rulează `Setup.exe`. Pentru ZIP portabil, extrage întregul dosar și lansează `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Pe Linux, instalează instrumentele, dezarhivează fișierul și rulează `./opensky`. [Ghidul Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Verifică actualizările din **Settings → Preferences → Check for Updates** sau din zona de notificare. Poți activa o verificare zilnică în GitHub. Instalarea din aplicație funcționează pe macOS și cu AppImage pe Linux. Actualizează manual arhiva `tar.gz`.

Fișierele pentru macOS și Windows sunt semnate digital. Apple a verificat aplicația pentru Mac și imaginea de disc prin serviciul său de notarizare. Pe Linux, instalați instrumentul X11 de mai jos sau urmați ghidul Omarchy pentru suport experimental Hyprland cu un display activ. Alte desktop-uri Wayland nu sunt susţinute. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstrație

[![Opensky cumpără prin voce pe Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

În demonstrație, Opensky găsește un aparat foto Instax Mini 13 roz la JB Hi-Fi, deschide o recenzie și adaugă aparatul în coș când i se cere. Înregistrarea a fost realizată pe Linux cu ChatGPT și GPT-6.3 Astra în modul Fast. Rularea a durat 73 de secunde. În clipul de 33 de secunde au fost tăiate pauzele și au fost adăugate o voce sintetică și muzică. [Vizionează cu subtitrări](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![A doua demonstrație · 3:40 · 2048 → LibreOffice → Excalidraw → fundalul desktopului](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[A doua demonstrație · 3:40 · 2048 → LibreOffice → Excalidraw → fundalul desktopului](https://anilkumara9.github.io/astradesk/#stargazing)

## Prima pornire

Pentru a încerca fără cont, alege **Skip for now**, scrie `label Salut` și apasă <kbd>Enter</kbd>. Vei vedea salutul pe ecran.

1. **Connection** — Alege furnizorul și modelul la configurare sau în **Settings**. Opensky poate găsi un furnizor deja configurat sau o autentificare ChatGPT prin Codex. Fără configurare, propune întâi Gemini 4 Live. Pentru vorbire, caută **Voice** sau **Live audio + video**.
2. **Continue → Check all permissions** — Pe Mac, permite **Accessibility** și **Screen Recording**. Redeschide Opensky dacă ți se cere. Pentru vorbire, permite **Microphone**. Pe Windows, Opensky nu poate controla ferestrele cu privilegii ridicate. Pe Linux verifică instrumentele necesare.
3. **Start listening** / **Use text only** — Alege voce sau text. Pentru un model text, salvează cu **Save changes**. Furnizorul și modelul apar sub câmpul de intrare și se pot modifica din **Settings → Connection**.

Pe Mac, alege **Settings → Permissions → Microphone → Allow**. Dacă ai refuzat accesul, permite Opensky în configurările macOS, la **Privacy & Security → Microphone**. Închide aplicația complet și pornește-o din nou.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Deschide bara cu scurtătura sau din meniul zonei de notificare. Bara se retrage cât timp lucrează Opensky. În caz de conflict, schimbă scurtătura din **Preferences**.

> [!IMPORTANT]
> **Stop** — Încheie sesiunea din bară sau din meniul zonei de notificare. Gemini Live și MiniCPM Live transmit sunetul microfonului și imaginea ecranului principal chiar și atunci când taci. MiniCPM prelucrează fluxul local. **Listen automatically on launch** — Cu această setare activată, transmiterea începe când deschizi Opensky. Închide ferestrele private și urmărește acțiunile. [Confidențialitatea și fluxurile de date](../../SECURITY.md)

<kbd>Esc</kbd> — Apasă o dată în timpul unei sarcini pentru a o opri și încă o dată în cel mult o secundă pentru a ascunde bara. Pe Omarchy, folosește regulile pentru fereastra flotantă și scurtăturile din ghid. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Limbă și comenzi locale

**Settings → Connection → Language** — Alegeţi limba pentru comenzile şi răspunsurile vocale scurte sau utilizaţi detecţia automată pentru a schimba limba. **Automatic** · [Compilare din codul sursă](#build-from-source) · [Selector de limbi](../screenshots/languages.png)

Scrie aceste exemple în bară pentru a le executa fără model. `Derulează în jos` · `Derulează în sus` · `Deschide calculatorul` · `Deschide browserul`

Tipă o comandă direct în bară pentru a trece modelul. Opreşte orice sesiune live pentru a termina difuzarea ecranului şi a microfonului. Pentru prima încercare, folosiți un document gol sau o pagină rolabilă.

| Tipul | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Deschideți o aplicație disponibilă pe desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Scrollaţi sub indicator. |
| `click` · `type Hello` | Faceți clic pe indicator sau introduceți în aplicația activă. Apăsați Enter pentru a trimite. |
| `press primary+a` · `select all` | Selectați toate cu Command+A pe Mac sau Ctrl+A pe Windows și Linux. |
| `next tab` · `zoom in` · `bold the selection` | Foloseşte scurtături de tastatură ale aplicaţiei. |
| `open downloads` | **Downloads** |
| `label Salut` | Arată-mi o etichetă temporară. |
| `screenshot` · `record 3` | Înlocuiți clipboardul cu o captura de ecran sau salvați un WebM mut în dosarul Filme sau videoclipuri. Înregistrarea suportă 1 până la 15 secunde. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Cererile mai lungi depind de model. Pentru vorbirea offline folosiți Whisper multilingv atunci când susține limba. Şoaptele pot auzi greşit vorbirea şi o comandă recunoscută poate acţiona imediat, aşa că rămâi la tastatură. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Introduceți o cerere</td><td>Întrebaţi cu voce tare .</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Alege o conexiune și un model</td><td>Verificați permisiunile desktop și microfon</td></tr>
</table>

Aceste ecranuri arată date de exemplu pe macOS. Verificările de autorizare variază în funcție de sistemul de operare. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Alegerea conexiunii

**Settings → Connection** — Gemini Live este util atunci când ecranul se schimbă în timp ce vorbeşti. În cazul în care Codex este deja semnat la ChatGPT, un model vocal poate folosi permisiunea planului fără credite API separate. Alegeți o opțiune locală după descărcarea modelului pentru a lucra offline.

| Conexiune | Cum funcţionează şi ce ai nevoie |
| --- | --- |
| ChatGPT · Codex | Trimite o scurtă clipă vocală și o ecrană după o pauză. Înregistrați-vă cu ChatGPT și alegeți un model cu capacitate vocală pentru discurs. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Streamează actualizările audio și de ecran folosind modelul implicit de mai jos. `gemini-4-live` · [Cheia de API Google Gemini](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Transmite actualizări audio și de ecran prin OpenRouter. Cheia are nevoie de acces în timp real, în prezent în alfa. `google/gemini-3.8-live` · [Cheia API OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Transmite sunetul în timp real și trimite o captură de ecran când începi să vorbești. Dacă ecranul se schimbă, trimite o nouă captură la final. Ai nevoie de o cheie API OpenAI cu acces la Realtime. Costurile sunt separate de abonamentul ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Trimite text și o captură de ecran la nevoie. Pentru comenzi vocale, folosește Whisper local. Modelul implicit are un tarif mai mare. `google/gemini-4-neon-fast` · [Cheia API Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Trimite o cerere de text sau clip vocal cu o captura de ecran. Alege un model care să susțină imagini și apeluri cu instrumente și verifică dacă există suport vocal înainte de a utiliza vorbă. `google/gemini-4-neon` · [Catalogul modelului](https://openrouter.ai/models) |
| Ollama | Utilizează un model de viziune local instalat. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Utilizează modelul de viziune încărcat în aplicația Studio pe acest calculator. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimental microfon local și flux de ecran. Răspunsuri în text fără un al doilea model sau o cheie API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky ţine Codexul gata între cereri. Cu modele susținute cum ar fi GPT-6.3 Astra, setările mai rapide scurtează pauza care încheie o comandă de la 360 la 260 ms și poate folosi mai mult de permisiunea dvs. Pentru pauze mai lungi în fraze, folosiți setările standard Codex. O cerere ratată nu trece la facturarea API plătită. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Începe să împărtăşeşti cu controlul microfonului. Stop încheie ambele curse. Modul de text trimite imagini la cerere și răspunsurile apar în bară.
- **OpenAI Realtime** — Alegeți sau introduceți un model de identificare. Modelul salvat are prioritate față de variabila mediului. `OPENSKY_MODEL`
- **Vercel AI Gateway** — În **Settings → Connection**, lipește cheia API și alege un model care acceptă imagini și apeluri de instrumente. Pentru vorbire, pornește Whisper și apasă **Refresh**. Sunetul rămâne pe calculator. Când e nevoie de model, Vercel și furnizorul ales primesc transcrierea și capturile de ecran. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Lipește cheia API în **Settings** sau setează variabila de mediu înainte de pornire. Cele două opțiuni OpenRouter folosesc aceeași cheie. Schimbarea furnizorului dezactivează ascultarea automată. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Modele locale

Descărcaţi mai întâi fişierele de model. Serviciile locale funcționează separat de Opensky și pot funcționa fără comisioane de internet sau API după instalare. Opensky se conectează la mașina locală și nu trece la un furnizor de cloud dacă serverul local nu funcționează. [Guidă completă pentru instalarea locală](../local.md)

- **Ollama** — Pornește Ollama și dezactivează funcțiile cloud. Descarcă un model care acceptă imagini, selectează-l la **Settings → Connection → Ollama** și salvează setările. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Pe Mac sau Windows, încarcă în MonstarX Studio un model care acceptă imagini, precum Qwen4 35B-A3B pe 4 biți. Lasă partajarea în rețea dezactivată. După schimbarea modelului, apasă **Refresh** în Opensky. În Studio 0.6.0, dezactivează **Memory Saver** pentru a trimite imagini. `127.0.0.1:8080`
- **Whisper** — Comenzile de mai jos compilează whisper.cpp și descarcă modelul multilingv `base` (148 MB). Modelul `small` ocupă 488 MB. Ai nevoie de Node.js 22.18 sau mai nou, CMake, instrumente C++, curl și tar. Serverul a fost testat pe Apple Silicon. Versiunile pentru Windows și Linux sunt experimentale. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Lasă serverul să ruleze. În **Settings → Connection**, selectează Ollama, MonstarX Studio sau Vercel AI Gateway și apasă **Refresh**. Verifică dacă apare **Whisper ready**. Acordă acces la microfon și încearcă o comandă de derulare. Dacă transcrierea corespunde unei comenzi integrate, Opensky nu capturează ecranul și nu apelează modelul vizual. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Rulează comenzile de mai jos din depozitul Studio pe care l-ai clonat. Fișierele modelului ocupă aproximativ 6,8 GB. Selectează **MiniCPM Live** și apasă **Start listening**. Serverul primește câte o secundă de sunet și un JPEG, inclusiv în timpul tăcerii. Răspunsul este textual. **Stop** închide sesiunea și eliberează modelul din memorie în modul **Memory Saver**. Oprește serverul din terminal cu <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Latență și arhitectură

Opensky se ocupă direct de comenzile locale recunoscute. Pentru alte solicitări captează ecranul atunci când conexiunea aleasă are nevoie de o imagine. Articolul de inginerie explică decizia de capturare a ecranului, de ce mai multe modele păreau să rateze aceeași cutie de verificare și cum au fost efectuate testele audio și video live. [În interiorul lui Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

În simulare, fundalul s-a schimbat din albastru în roșu la jumătatea înregistrării vocale. Gemini Live a răspuns „roșu” la toate cele opt încercări, câte patru pentru fiecare model. Valorile sunt mediane ale apelurilor API reale cu voce sintetică. Conectarea are loc o singură dată pe sesiune. Al doilea timp se măsoară de la finalul vorbirii până la prima cerere de acțiune, înainte de clic sau apăsarea unei taste.

| Model live | Conexiune în câteva secunde | Sfârşitul cuvântului la acţiune în câteva secunde |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google limitează fluxul video Gemini Live la un cadru pe secundă. În teste, prima cerere de acțiune a venit după terminarea vorbirii. Skydive măsoară timpul de la apariția informației noi până la clic, deci timpii nu se pot compara direct. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite video](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metoda de testare și date](../latency.md)

Cu Whisper deja încărcat pe un M3 Max cu 48 GB de memorie, derularea a durat 369 ms de la sfârșitul vorbirii la cererea de acțiune și 309 ms la repetare. Nu a fost necesară o captură de ecran. În 20 de încercări cu `label` pe Apple Silicon, cu bara deschisă, mediana a fost de 7,7 ms, iar percentila 95 de 10,1 ms până la actualizarea suprapunerii, înainte de reîmprospătarea ecranului.

Testele de mai jos au cerut modelelor de viziune să pună la punct șapte controale. Timpul începe cu imaginea în memorie și se termină după ce Opensky verifică marca propusă. Sunt incluse și încercările nereușite.

| Model de viziune | Mediana în secunde | Marci în interiorul ţintei |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

În alt test, MiniCPM Live a identificat culoarea nouă în toate cele șase încercări cu modelul deja încărcat. Mediana până la răspunsul textual a fost de 1,31 s. Într-o sesiune separată, **Memory Saver** a redus vârful de memorie măsurat al serverului de la 11,47 la 9,89 GiB. [Timpuri și punctajuri locale ale modelului](../latency.md#local-models) · [Rezultatele brute](../benchmarks/)

## Costuri

Opensky este gratuit. Comenzile integrate și modelele locale nu au costuri API. ChatGPT folosește cota din Codex. Estimările în dolari SUA presupun 30 de comenzi vocale a câte șase secunde pe oră, o acțiune și o cerere ulterioară per comandă și o sesiune nouă la fiecare trei comenzi.

| Conexiune | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minute de împărțire pe oră | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 de minute de împărțire pe oră | $3.08 | $15.39 | $24.63 |

Ambele rânduri pentru Gemini Live pornesc de la aceleași 30 de comenzi. Costul depinde de cât timp rămâne activă transmiterea sunetului și ecranului între comenzi. [Prețuri și ipoteze](../costs.md)

## Depanare și confidențialitate

- Dacă barul nu se deschide, utilizați meniul cutii pentru a verifica scurtătura de tastatură. Hyprland poate intercepta cheile implicite. Urmați ghidul Omarchy și testați scurtătura stop înainte de a delega acțiunile desktop. [Ghidul Linux](../linux.md)
- În cazul în care clicurile, tiparea sau captarea nu reușesc, verificați permisiunile pe macOS și instrumentele desktop necesare pe Linux. Testarea cu un document gol și verificarea alinierii indicatorului dacă se utilizează scalarea afișării. Pe Linux, Opensky poate observa mișcarea indicatorului în timpul unei sarcini, dar nu poate detecta în mod fiabil când începeți să scrieți.
- Dacă lista de modele este goală, pornește serverul local și apasă **Refresh**. Dacă vezi **Text only**, verifică Whisper și permisiunea microfonului. Pentru MiniCPM, eliberează memoria folosită de alte modele mari și așteaptă încărcarea inițială.
- Furnizorii de cloud pot primi capturi de ecran, audio sau transcrieri, în funcție de conexiune. Serviciile locale folosesc adrese loopback. Alt software de pe calculator ar putea imita un server local, iar un proces MiniCPM oprit poate lăsa în urmă fișiere media temporare. [Securitate și intimitate](../../SECURITY.md)

<a name="build-from-source"></a>

## Compilare din codul sursă

Foloseşte Node.js 24 şi npm. Pe Linux, instalaţi mai întâi instrumentele desktop. [Ghidul Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comandă | Scopul |
| --- | --- |
| `npm run check` | Verificați formatarea și rulați testele offline. |
| `npm run smoke` | Lansați un test grafic izolat cu date de ecran sintetice și fără apeluri de model. |
| `npm run test:gemini` | Măsurați o cerere Gemini Live cu un desktop simulat. Pot fi aplicate taxe de API. [Instrucțiuni de testare](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testează un model local cu imagini de ecran. [Valori de referință locali](../latency.md#local-models) |
| `npm run pack` | Construiți și inspectați o aplicație despachetată pentru sistemul de operare actual. |
| `npm run dist` | Construieşte instalatori şi arhive pentru sistemul ţintă. |

Când raportezi o eroare, include sistemul de operare, intrarea pe care ai încercat-o și ce s-a întâmplat. Ghidul contributiv explică controalele desktop, recunoașterea de comenzi, sesiunile de model și verificările de eliberare. [Raportaţi o problemă](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Ghidul contributiv](../../CONTRIBUTING.md)

## Licență

Licența MIT permite utilizarea, modificarea și crearea de versiuni derivate ale Opensky. Nu ai nevoie de un cont Opensky sau server privat. Serviciile și modelele terțe au condiții proprii. [MIT](../../LICENSE) · [Credite de referință](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
