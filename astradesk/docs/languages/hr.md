[← Jezici](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · hrvatski

Upravljaj računalom glasom ili pisanim naredbama. Opensky je eksperimentalna alternativa otvorenog koda nadahnuta projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Zamoli Opensky da ti pokaže gumb za isključivanje mikrofona u videopozivu ili da preuzme sliku s prstenovima. Na macOS-u, Windowsu i Linuxu može otvarati aplikacije, klikati, pisati i raditi u više prozora. Projekt je započeo kao pokus da se vidi koliko se javnim API-jima može približiti brzini Skydivea. Aplikacija, testovi i paketi izrađeni su uz GPT-6.3 Astra u Codexu. Sam odabireš model za svoje zahtjeve. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Preuzimanje i instalacija

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Izgradnja iz izvornog koda](#build-from-source)

| Platforma | Preuzimanje | Instalacija |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Na Macu otvori DMG datoteku i povuci Opensky u mapu **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Na Windowsima pokreni `Setup.exe`. Ako koristiš ZIP, raspakiraj cijelu mapu i pokreni `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Na Linuxu instaliraj potrebne alate, raspakiraj arhivu i pokreni `./opensky`. [Linux vodič](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Provjeri ažuriranja u **Settings → Preferences → Check for Updates** ili iz područja obavijesti. Možeš uključiti dnevnu provjeru na GitHubu. Instalacija iz aplikacije radi na macOS-u i s Linux AppImageom. Arhivu `tar.gz` ažuriraj ručno.

Datoteke za macOS i Windows digitalno su potpisane. Apple je potvrdio aplikaciju za Mac i sliku diska svojim sustavom notarizacije. Na Linuxu, instalirajte alat X11 ispod ili slijedite Omarchy vodič za eksperimentalnu podršku Hyprland s jednim aktivnim prikazom. Ostali Wayland desktopovi nisu podržani. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstracija

[![Opensky kupovina glasom na Linuxu](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

U demonstraciji Opensky pronalazi ružičasti Instax Mini 13 u trgovini JB Hi-Fi, otvara recenziju i na zahtjev dodaje fotoaparat u košaricu. Snimka je nastala na Linuxu uz ChatGPT i GPT-6.3 Astra u načinu Fast. Izvršavanje je trajalo 73 sekunde. Iz isječka od 33 sekunde izbačene su stanke te su dodani sintetizirani glas i glazba. [Pogledaj s titlovima](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](https://anilkumara9.github.io/astradesk/#stargazing)

## Prvo pokretanje

Za probu bez računa odaberi **Skip for now**, upiši `label Bok` i pritisni <kbd>Enter</kbd>. Nakratko ćeš vidjeti pozdrav.

1. **Connection** — Odaberi pružatelja i model tijekom postavljanja ili u **Settings**. Opensky može prepoznati postojeće postavke ili prijavu na ChatGPT putem Codexa. Bez postavki prvo nudi Gemini 4 Live. Za govor potraži **Voice** ili **Live audio + video**.
2. **Continue → Check all permissions** — Na Macu dopusti **Accessibility** i **Screen Recording**. Ponovno pokreni Opensky ako sustav to zatraži. Za govor dopusti **Microphone**. Na Windowsu Opensky ne upravlja prozorima s povišenim ovlastima. Na Linuxu provjerava potrebne alate.
3. **Start listening** / **Use text only** — Odaberi glas ili tekst. Postavke tekstnog modela spremi gumbom **Save changes**. Pružatelja i model vidiš ispod polja za unos, a mijenjaš ih u **Settings → Connection**.

Na Macu odaberi **Settings → Permissions → Microphone → Allow**. Ako si odbio pristup, dopusti Opensky u postavkama macOS-a pod **Privacy & Security → Microphone**. Potpuno zatvori aplikaciju i ponovno je pokreni.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Prikaži traku prečacem ili izbornikom u području obavijesti. Traka se makne dok Opensky radi. Ako drugi program koristi prečac, promijeni ga u **Preferences**.

> [!IMPORTANT]
> **Stop** — Završi sesiju iz trake ili izbornika u području obavijesti. Gemini Live i MiniCPM Live dijele zvuk mikrofona i glavni zaslon čak i kad ne govoriš. MiniCPM obrađuje prijenos lokalno. **Listen automatically on launch** — Uz ovu postavku dijeljenje počinje čim otvoriš Opensky. Zatvori privatne prozore i prati radnje. [Privatnost i tokovi podataka](../../SECURITY.md)

<kbd>Esc</kbd> — Pritisni jednom za zaustavljanje radnje i ponovno unutar sekunde za skrivanje trake. Za Omarchy primijeni pravila za plutajući prozor i prečace iz vodiča. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Jezik i lokalne naredbe

**Settings → Connection → Language** — Izaberite jezik za kratke glasovne zapovijedi i odgovore ili koristite automatsko otkrivanje za promjenu jezika. **Automatic** · [Izgradnja iz izvornog koda](#build-from-source) · [Izbornik jezika](../screenshots/languages.png)

Upiši ove primjere u traku da ih pokreneš bez modela. `Pomakni se dolje` · `Pomakni se gore` · `Otvori kalkulator` · `Otvori preglednik`

Napiši komandu direktno u traku da preskočiš model. Zaustavite bilo kakvu uživo sesiju prvo završiti ekran i mikrofone struje. Za prvi test upotrebite prazan dokument ili preglednu stranicu.

| Vrsta | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otvori aplikaciju dostupnu na svom radnom mjestu. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Pomiče sadržaj ispod pokazivača. |
| `click` · `type Hello` | Klikne na mjestu pokazivača ili upiše tekst u aktivnu aplikaciju. Potvrdi naredbu tipkom Enter. |
| `press primary+a` · `select all` | Odabire sve tipkama Command+A na Macu ili Ctrl+A u Windowsu i Linuxu. |
| `next tab` · `zoom in` · `bold the selection` | Koristi tipkovne prečace aplikacije. |
| `open downloads` | **Downloads** |
| `label Bok` | Pokaži privremenu oznaku. |
| `screenshot` · `record 3` | Kopira snimku zaslona u međuspremnik ili sprema videozapis bez zvuka u formatu WebM u mapu Movies ili Videos. Snimanje može trajati od 1 do 15 sekundi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Duže zahtjeve zavise od modela. Za offline govor koristite višejezični Whisper kada podržava jezik. Šaptanje može pogrešno čuti govor i prepoznata zapovijed može odmah djelovati, tako da ostanite na tastaturi. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Upišite zahtjev</td><td>Pitaj glasno.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Izaberite vezu i model</td><td>Provjerite ovlaštenja za desktop i mikrofon</td></tr>
</table>

Ovi snimci prikazuju primjerične podatke o macOS-u. Provjera dozvola se razlikuje po operativnom sustavu. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Odabir veze

**Settings → Connection** — Gemini Live je korisno kada se ekran mijenja dok govorite. Ako je Codex već potpisan na ChatGPT-u, glasovni model može koristiti dopust plana bez odvojenih API kredita. Izaberite lokalnu opciju nakon preuzimanja modela kako biste radili offline.

| Povezivanje | Kako to funkcionira i što vam je potrebno |
| --- | --- |
| ChatGPT · Codex | Nakon pauze šalje kratku glasovnu snimku i sliku zaslona. Prijavi se putem ChatGPT-a i odaberi model s oznakom **Voice**. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Šalje zvuk i slike zaslona Googleu u stvarnom vremenu. `gemini-4-live` · [Google Gemini API ključ](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Šalje zvuk i slike zaslona putem OpenRoutera. API ključ mora imati pristup prijenosu u stvarnom vremenu (alfa). `google/gemini-3.8-live` · [OpenRouter API ključ](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Prenosi zvuk i šalje sliku zaslona kad počneš govoriti. Ako se zaslon promijeni, šalje još jednu sliku na kraju. Potreban je OpenAI API ključ s pristupom usluzi Realtime. Korištenje se naplaćuje zasebno od pretplate na ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Po potrebi šalje tekst i snimku zaslona. Za glasovne naredbe upotrijebi lokalni Whisper. Zadani model pripada skupljem cjenovnom razredu. `google/gemini-4-neon-fast` · [Ključ API](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Šalje tekst ili glasovnu snimku sa slikom zaslona. Odaberi model koji podržava slike i pozive alata. Za glasovne naredbe potraži oznaku **Voice**. `google/gemini-4-neon` · [Katalog modela](https://openrouter.ai/models) |
| Ollama | Koristi lokalno instaliran model koji prepoznaje slike. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Koristi model za obradu slika učitan u aplikaciji Studio na istom računalu. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperimentalno obrađuje zvuk s mikrofona i sliku zaslona na računalu. Odgovara tekstom bez dodatnog modela ili API ključa. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky drži Codex spremnim između zahtjeva. Uz modele poput GPT-6.3 Astra postavke **Fast** i **Ultrafast** skraćuju stanku za prepoznavanje kraja naredbe s 360 na 260 ms, ali mogu brže potrošiti kvotu. Ako često zastaneš usred rečenice, odaberi **Use Codex settings**. Ako zahtjev ne uspije, Opensky neće automatski prijeći na naplatu putem API-ja.
- **Gemini Live** — Gumbom mikrofona pokrećeš dijeljenje zvuka i zaslona. Gumb **Stop** prekida oba prijenosa. U tekstnom načinu rada slike se šalju na zahtjev, a odgovori se pojavljuju na traci.
- **OpenAI Realtime** — Odaberi model ili upiši njegovu oznaku. Spremljeni odabir ima prednost pred varijablom okoline `OPENSKY_MODEL`.
- **Vercel AI Gateway** — U **Settings → Connection** zalijepi API ključ i odaberi model koji prihvaća slike i pozive alata. Za govor pokreni Whisper i klikni **Refresh**. Zvuk ostaje na računalu. Kada je model potreban, Vercel i odabrani pružatelj dobivaju prijepis i snimke zaslona. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Zalijepi API ključ u **Settings** ili postavi odgovarajuću varijablu okoline prije pokretanja. Obje opcije OpenRouter koriste isti ključ. Promjenom pružatelja prekida se automatsko slušanje. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokalni modeli

Prvo preuzmi datoteke modela. Lokalne usluge rade odvojeno od Opensky-ja i mogu raditi bez interneta ili API pristojbi nakon postavljanja. Opensky se povezuje s lokalnim strojem i ne prelazi na pružatelja cloud-a ako lokalni server ne uspije. [Potpuni lokalni vodič za postavljanje](../local.md)

- **Ollama** — Pokreni Ollama i isključi njegove funkcije u oblaku. Preuzmi model koji prihvaća slike, odaberi ga u **Settings → Connection → Ollama** i spremi postavke. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — U MonstarX Studio na Macu ili Windowsu učitaj model koji prihvaća slike, primjerice 4-bitni Qwen4 35B-A3B. Ostavi mrežno dijeljenje isključeno. Nakon promjene modela u Openskyju klikni **Refresh**. Za slike u Studiju 0.6.0 isključi **Memory Saver**. `127.0.0.1:8080`
- **Whisper** — Naredbe ispod izgrađuju whisper.cpp i preuzimaju višejezični model `base` (148 MB). Model `small` zauzima 488 MB. Potrebni su Node.js 22.18 ili noviji, CMake, C++ alati, curl i tar. Poslužitelj je testiran na Apple Siliconu. Izdanja za Windows i Linux su eksperimentalna. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Ostavi poslužitelj pokrenut. U **Settings → Connection** odaberi Ollama, MonstarX Studio ili Vercel AI Gateway i klikni **Refresh**. Pričekaj **Whisper ready**. Dopusti mikrofon i isprobaj naredbu za pomicanje. Ako prijepis odgovara ugrađenoj naredbi, Opensky preskače snimku zaslona i model za slike. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Pokreni sljedeće naredbe u kloniranom repozitoriju Studija. Datoteke modela zauzimaju oko 6,8 GB. Odaberi **MiniCPM Live** i pritisni **Start listening**. Poslužitelj prima po jednu sekundu zvuka i jedan JPEG, čak i u tišini. Odgovara tekstom. **Stop** zatvara sesiju i oslobađa memoriju modela u načinu **Memory Saver**. Zaustavi poslužitelj u terminalu tipkama <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Kašnjenje i arhitektura

Opensky se direktno bavi lokalnim zapovjedama. Za druge zahtjeve snima ekran kada odabrana veza zahtijeva sliku. Tehnički članak objašnjava odluku o snimanju ekrana, zašto se čini da nekoliko modela nedostaje ista kontrolna kutija i kako su provedeni uživo audio i video testovi. [U Openskyju](https://saadkamal.github.io/opensky/inside-opensky/)

U simulaciji se pozadina promijenila iz plave u crvenu usred glasovne snimke. Gemini Live odgovorio je „crvena” u svih osam pokušaja, četiri po modelu. Tablica prikazuje medijane stvarnih API poziva sa sintetiziranim govorom. Povezivanje se obavlja jednom po sesiji. Drugo vrijeme mjeri se od kraja govora do prvog zahtjeva za radnju, prije klika ili pritiska tipke.

| Živ model | Povezivanje u sekundi | Kraj govora do akcije u sekundi |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ograničava video za Gemini Live na jednu sličicu u sekundi. U testovima je prvi zahtjev za radnju stigao po završetku govora. Skydive mjeri od prikaza nove informacije do klika, pa rezultati nisu izravno usporedivi. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video ograničenje](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metod i podaci o ispitivanju](../latency.md)

S već učitanim Whisperom na M3 Maxu s 48 GB memorije, od kraja govora do zahtjeva za pomicanje prošlo je 369 ms, u ponavljanju 309 ms. Oba pokušaja prošla su bez snimke zaslona. U 20 izvođenja naredbe `label` na Apple Siliconu s otvorenom trakom medijan je bio 7,7 ms, a 95. percentil 10,1 ms do ažuriranja sloja, prije osvježavanja zaslona.

Sljedeći testovi tražili su od modela vida da ukazuju na sedam kontrola. Vrijeme počinje s slikom u pamćenju i završava nakon što Opensky provjeri predloženi znak. U rezultate se ubrajaju i neuspjeli pokušaji.

| Modela vizije | Medijan u sekundi | Znakovi unutar cilja |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

U drugom je testu MiniCPM Live prepoznao novu boju u svih šest pokušaja s učitanim modelom. Medijan do tekstnog odgovora bio je 1,31 s. U zasebnoj sesiji **Memory Saver** smanjio je najveću izmjerenu potrošnju memorije poslužitelja s 11,47 na 9,89 GiB. [Brzina i preciznost lokalnih modela](../latency.md#local-models) · [Izvorni rezultati](../benchmarks/)

## Troškovi

Opensky je besplatan. Ugrađene naredbe i lokalni modeli nemaju API naknade. ChatGPT troši tvoju kvotu za Codex. Procjene u američkim dolarima polaze od 30 glasovnih naredbi od šest sekundi po satu, jedne radnje i naknadnog zahtjeva po naredbi te nove sesije nakon svake tri naredbe.

| Povezivanje | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuta dijeljenja na sat | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuta dijeljenja na sat | $3.08 | $15.39 | $24.63 |

Oba retka Gemini Live računaju istih 30 naredbi. Račun ovisi o tome koliko dugo između naredbi ostaviš uključeno dijeljenje zvuka i zaslona. [Cijene i pretpostavke](../costs.md)

## Rješavanje problema i privatnost

- Ako se traka ne otvara, provjeri tipkovne prečace u izborniku na programskoj traci. Hyprland može presresti zadane prečace. Prije prve naredbe provjeri radi li prečac za zaustavljanje. [Vodič za Linux i Omarchy](../linux.md)
- Ako klikovi, unos teksta ili snimanje ne rade, provjeri dopuštenja na Macu i instalirane alate na Linuxu. Otvori prazan dokument i provjeri položaj pokazivača ako koristiš skaliranje zaslona. Na Linuxu Opensky može otkriti pomak pokazivača tijekom zadatka, ali ne prepoznaje pouzdano kad počneš tipkati.
- Ako je popis modela prazan, pokreni lokalni poslužitelj i klikni **Refresh**. Ako vidiš **Text only**, provjeri Whisper i dopuštenje za mikrofon. Za MiniCPM oslobodi memoriju koju zauzimaju drugi veliki modeli i pričekaj učitavanje.
- Ovisno o načinu povezivanja, pružatelji usluga u oblaku mogu dobiti slike zaslona, zvuk ili prijepise. Lokalne usluge koriste povratnu adresu računala. Drugi programi mogu se predstaviti kao lokalni poslužitelj. Nakon prekida procesa MiniCPM mogu ostati privremene medijske datoteke. [Sigurnost i privatnost](../../SECURITY.md)

<a name="build-from-source"></a>

## Izgradnja iz izvornog koda

Koristite Node.js 24 i npm. Na Linuxu, prvo instaliraj desktop alate. [Linux vodič](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Naredba | Svrha |
| --- | --- |
| `npm run check` | Provjeri oblikovanje koda i pokreni lokalne testove. |
| `npm run smoke` | Pokrenite izolirani grafički test s sintetskim ekranskim podacima i bez modela poziva. |
| `npm run test:gemini` | Izmjeri odziv usluge Gemini Live na simuliranoj radnoj površini. Pozivi API-ja mogu se naplatiti. [Uputstva za ispitivanje](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Provjerite lokalni model s uzorcima ekrana. [Lokalni referentni vrijednosti](../latency.md#local-models) |
| `npm run pack` | Izgradite i provjerite aplikaciju za trenutni operativni sustav. |
| `npm run dist` | Izgradi instalatore i arhive za ciljani sustav. |

Kad prijavljuješ grešku, navedi operativni sustav, naredbu i što se dogodilo. [Prijavite problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Vodič za doprinos projektu](../../CONTRIBUTING.md)

## Licenca

Licenca MIT dopušta uporabu, izmjene i izradu vlastitih verzija Openskyja. Ne trebaju ti račun za Opensky ni privatni pozadinski poslužitelj. Usluge i modeli trećih strana imaju vlastite uvjete. [MIT](../../LICENSE) · [Sredstva za referentne vrijednosti](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
