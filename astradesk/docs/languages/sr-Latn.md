[← Jezici](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · srpski (latinica)

Upravljaj računarom glasom ili pisanim komandama. Opensky je eksperimentalna alternativa otvorenog koda inspirisana projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Zamoli Opensky da ti na video-pozivu pokaže dugme za isključivanje mikrofona ili preuzme sliku s prstenovima. Na macOS-u, Windowsu i Linuxu otvara aplikacije, klikće, kuca i radi u više prozora. Projekat je počeo kao ogled da se proveri koliko javni API-ji mogu da se približe brzini Skydive demonstracije. Aplikacija, testovi i paketi napravljeni su uz GPT-6.3 Astra u Codexu. Sam biraš model koji obrađuje tvoje zahteve. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Preuzimanje i instalacija

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Kompajliranje iz izvornog koda](#build-from-source)

| Platforma | Preuzmite | Instalacija |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Na Mac računaru prevuci Opensky iz DMG datoteke u fasciklu **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Na Windowsu pokreni `Setup.exe`. Za prenosivi ZIP, izvadite celu fascinu i pokrenute `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Na Linuxu instaliraj potrebne alate, raspakuj arhivu i pokreni `./opensky`. [Linuks vodič](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Proveri ažuriranja u **Settings → Preferences → Check for Updates** ili meniju na sistemskoj traci. Možeš da uključiš dnevnu proveru na GitHubu. Instaliranje iz aplikacije radi na macOS-u i uz AppImage na Linuxu. Arhivu `tar.gz` ažuriraj ručno.

Datoteke za macOS i Windows imaju digitalni potpis. Apple je proverio aplikaciju za Mac i sliku diska putem svoje usluge notarizacije. Na Linuksu, instalirajte instrument X11 ispod ili pratite Omarchy vodič za eksperimentalnu podršku Hipraland sa jednom aktivnim displejem. Drugi Vejlandski radnici nisu podržani. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstracija

[![Opensky kupuje glasnim putem na Linuksu](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

Na demonstraciji Opensky pronalazi roze Instax Mini 13 u prodavnici JB Hi-Fi, otvara recenziju i na zahtev dodaje fotoaparat u korpu. Snimak je nastao na Linuxu koristeći ChatGPT i GPT-6.3 Astra u režimu Fast. Izvršavanje je trajalo 73 sekunde. U snimku od 33 sekunde skraćene su pauze i dodati su sintetički glas i muzika. [Pogledaj sa titlovima](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](https://anilkumara9.github.io/astradesk/#stargazing)

## Prvo pokretanje

Za probu bez naloga izaberi **Skip for now**, unesi `label Zdravo` i pritisni <kbd>Enter</kbd>. Videćeš pozdrav.

1. **Connection** — Izaberi pružaoca usluge i model pri podešavanju ili u **Settings**. Opensky može da pronađe postojeću konfiguraciju ili prijavu u ChatGPT preko Codexa. Bez konfiguracije prvo nudi Gemini 4 Live. Za govor potraži **Voice** ili **Live audio + video**.
2. **Continue → Check all permissions** — Na Macu dozvoli **Accessibility** i **Screen Recording**. Ponovo otvori Opensky ako sistem to zatraži. Za govor dozvoli **Microphone**. Na Windowsu aplikacija ne može da upravlja prozorima sa povišenim ovlašćenjima. Na Linuxu proverava potrebne alate.
3. **Start listening** / **Use text only** — Izaberi glas ili tekst. Za tekstualni model sačuvaj podešavanja preko **Save changes**. Pružalac usluge i model prikazani su ispod polja za unos i menjaju se u **Settings → Connection**.

Na Macu otvori **Settings → Permissions → Microphone → Allow**. Ako si odbio pristup, dozvoli Opensky u podešavanjima macOS-a, u **Privacy & Security → Microphone**. Potpuno zatvori aplikaciju i pokreni je ponovo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Prikaži traku preko prečice ili menija na sistemskoj traci. Traka se sklanja dok Opensky radi. Ako prečicu koristi druga aplikacija, promeni je u **Preferences**.

> [!IMPORTANT]
> **Stop** — Završi sesiju na traci ili u meniju na sistemskoj traci. Gemini Live i MiniCPM Live dele zvuk mikrofona i sliku glavnog ekrana čak i dok ćutiš. MiniCPM obrađuje prenos lokalno. **Listen automatically on launch** — Uz ovu postavku deljenje počinje čim otvoriš Opensky. Zatvori prozore s privatnim sadržajem i prati radnje. [Konfidencialnost i potoci podataka](../../SECURITY.md)

<kbd>Esc</kbd> — Tokom zadatka pritisni jednom za zaustavljanje i još jednom u roku od jedne sekunde da sakriješ traku. Za Omarchy koristi pravila za plutajući prozor i prečice iz vodiča. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Jezik i lokalne komande

**Settings → Connection → Language** — Izaberite svoj jezik za kratke glasne komande i odgovore, ili koristite automatski detektor za menjanje jezika. **Automatic** · [Kompajliranje iz izvornog koda](#build-from-source) · [Izbor jezika](../screenshots/languages.png)

Unesi ove primere u traku da ih izvršiš bez modela. `Pomeri se nadole` · `Pomeri se nagore` · `Otvori kalkulator` · `Otvori pregledač`

Upišite komandu direktno u bar da biste propustili model. Prestani sa bilo kojim živom sesijom da završiš emisije ekrana i mikrofana. Za prvi test koristite praznu dokumentaciju ili prevarujuću stranicu.

| Tip | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otvori aplikaciju dostupnu na računarskom računaru. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Prokruti ispod ukazatelя. |
| `click` · `type Hello` | Kliknite na pokazivač ili vnesete u aktivnu aplikaciju. Natisni Enter da biste poslali. |
| `press primary+a` · `select all` | Izaberite sve sa komandom+A na Maku ili KTRL+A na Vindovsu i Linuksu. |
| `next tab` · `zoom in` · `bold the selection` | Koristite skorce klaviature aplikacije. |
| `open downloads` | **Downloads** |
| `label Zdravo` | Pokažite privremenu oznaku. |
| `screenshot` · `record 3` | Zamenite klipbord sa snimkom ekrana, ili spasite tiho VebM u papku Film ili video. Zapis podržava 1 do 15 sekundi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Duži zahtevi zavise od modela. Za oflajn govor koristite višejezični Visper kada podržava jezik. Šepnje može pogrešno čuti govor i prepoznata komanda može odmah da deluje, tako da ostanete na klaviaturi. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Upisati zahtev</td><td>Pitajte jako.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Izaberete povezanost i model</td><td>Proverite dozvole za račun i mikrofon</td></tr>
</table>

Ovi skrinšotovi prikazuju primerne podatke o macOS-u. Proverka dozvola varira u zavisnosti od operativnog sistema. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Izbor veze

**Settings → Connection** — Gemini Live je koristan kada se ekran menja dok govorite. Ako je Codex već prijavljen na ChatGPT, glasni model može koristiti kvotu plana bez odvojenih kredita API-a. Izaberite lokalnu opciju nakon preuzimanja modela za rad oflajn.

| Sprema | Kako to radi i šta ti je potrebno |
| --- | --- |
| ChatGPT · Codex | Pošalje kratku glasovu klip i skrinšot nakon pauze. Upišite se sa ChatGPT-om i odaberete model koji može da govori. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Struj audio i ekrana ažuriranja koristeći defolt model ispod. `gemini-4-live` · [Google Gemini API ključ](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Prevodi audio i ekranske ažuriranja kroz OpenRouter. Ključ treba pristup u realnom vremenu, trenutno u alfa. `google/gemini-3.8-live` · [OpenRouter API ključ](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Strumi audio i šalje skrinšot kada se govor počinje, plus sveža slika na kraju ako se ekran promeni. Koristite OpenAI API ključ sa pristupam u realnom vremenu. Ovo se računa odvojeno od ChatGPT-a. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Po potrebi šalje tekst i snimak ekrana. Za glasovne komande koristi lokalni Whisper. Podrazumevani model ima višu cenu. `google/gemini-4-neon-fast` · [Ključ API portala](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Pošalje tekstovo zahtev ili glasni klip sa snimkom ekrana. Izaberite model koji podržava slike i instrumentalne pozive, i proverite da li podržava glas pre upotrebe govora. `google/gemini-4-neon` · [Katalog modela](https://openrouter.ai/models) |
| Ollama | Koristi instaliran lokalni model vidjenja. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Koristi model vizije nagruđen u studij aplikaciji na ovom računaru. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperimentalni lokalni mikrofon i struja ekrana. Odgovori u tekstu bez drugog modela ili API ključa. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky čuva Codex spreman između zahteva. Sa podržanim modelama kao što je GPT-6.3 Astra, brže podešavanja susu pauzu koja završava komandu od 360 do 260 ms i mogu koristiti više od vašeg dozvole. Za duže pauze u rečenicama, koristite podešavanje kodes. Nepospješno zahtev ne prelazi na platnu API fakturizaciju. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Počni da deliš sa mikrofonom. Stop završava oba struja. Tekstovi režim šalje slike na zahtev, a odgovori se pojavljuju u traci.
- **OpenAI Realtime** — Izaberete ili unesete identifikator obraza. Sačuvani model ima prioritet nad promenljivom sredine. `OPENSKY_MODEL`
- **Vercel AI Gateway** — U **Settings → Connection** unesi API ključ i izaberi model koji prihvata slike i podržava pozive alata. Za govor pokreni Whisper i klikni **Refresh**. Zvuk ostaje na računaru. Kad je potreban model, Vercel i izabrani pružalac dobijaju prepis i snimke ekrana. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Nalepi API ključ u **Settings** ili postavi promenljivu okruženja pre pokretanja. Obe opcije OpenRouter koriste isti ključ. Promena pružaoca usluge isključuje automatsko slušanje. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokalni modeli

Preuzmite datoteke modeli. Lokalne usluge se pokreću odvojeno od Openskija i mogu raditi bez interneta ili API taksama nakon postavljanja. Opensky se povezuje sa lokalnom mašinom i ne prelazi na oblačni provajder ako lokalni server ne uspe. [Popuna lokalna vodica za podešavanje](../local.md)

- **Ollama** — Pokreni Ollama i isključi funkcije u oblaku. Preuzmi model koji prima slike, izaberi ga u **Settings → Connection → Ollama** i sačuvaj podešavanja. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Na Macu ili Windowsu učitaj u MonstarX Studio model koji prima slike, npr. 4-bitni Qwen4 35B-A3B. Ostavi deljenje preko mreže isključeno. Posle promene modela klikni **Refresh** u Openskyju. U Studiju 0.6.0 isključi **Memory Saver** za rad sa slikama. `127.0.0.1:8080`
- **Whisper** — Komande ispod kompajliraju whisper.cpp i preuzimaju višejezični model `base` (148 MB). Model `small` zauzima 488 MB. Potrebni su Node.js 22.18 ili noviji, CMake, C++ alati, curl i tar. Server je isproban na Apple Siliconu. Verzije za Windows i Linux su eksperimentalne. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Ostavi server pokrenut. U **Settings → Connection** izaberi Ollama, MonstarX Studio ili Vercel AI Gateway i klikni **Refresh**. Proveri da li piše **Whisper ready**. Dozvoli mikrofon i isprobaj komandu za pomeranje. Ako se prepis podudara sa ugrađenom komandom, Opensky preskače snimak ekrana i vizuelni model. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Pokreni komande ispod u kloniranom repozitorijumu Studija. Datoteke modela zauzimaju oko 6,8 GB. Izaberi **MiniCPM Live** i klikni **Start listening**. Server prima po jednu sekundu zvuka i jedan JPEG, čak i tokom tišine. Odgovor stiže kao tekst. **Stop** završava sesiju i oslobađa model iz memorije u režimu **Memory Saver**. Zaustavi server u terminalu prečicom <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Kašnjenje i arhitektura

Opensky direktno upravlja lokalnim komandama. Za druge zahteve on snima ekran kada je izabranim povezivanjem potrebna slika. Inženjerski članak objašnjava odluku o skrinšotu, zašto je nekoliko modela izgledalo da nedostaje ista kutija za proverenje i kako su se radili živo audio i video testovi. [U Openskiju](https://saadkamal.github.io/opensky/inside-opensky/)

Na simuliranoj radnoj površini pozadina je prešla iz plave u crvenu na polovini glasovnog snimka. Gemini Live je odgovorio „crvena” u svih osam pokušaja, četiri po modelu. Vrednosti su medijane stvarnih API poziva sa sintetičkim govorom. Veza se uspostavlja jednom po sesiji. Drugo vreme se meri od kraja govora do prvog zahteva za radnju, pre klika ili pritiska tastera.

| Živ model | Sprema u sekundi | Kraj reči u akciju za sekundi |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ograničava video Gemini Live na jednu sličicu u sekundi. U testu je prvi zahtev za radnju stigao po završetku govora. Skydive meri vreme od prikaza nove informacije do klika, pa rezultati nisu neposredno uporedivi. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limit videa](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metod testiranja i podaci](../latency.md)

Sa već učitanim Whisperom na M3 Maxu sa 48 GB memorije, od kraja govora do zahteva za pomeranje prošlo je 369 ms, a u ponovljenom pokušaju 309 ms. Snimci ekrana nisu korišćeni. U 20 pokušaja sa `label` na Apple Siliconu i otvorenom trakom medijana je bila 7,7 ms, a 95. percentil 10,1 ms do osvežavanja sloja, pre osvežavanja ekrana.

Sledeći testovi su zahtevali od modela vidjenja da ukazuju na sedam kontrola. Vreme počinje sa slikom u memoriji i završava se nakon što Opensky proveri predložen znak. U rezultate ulaze i neuspešni pokušaji.

| Model vidjenja | Medijan u sekundama | Znaci unutar ciljeva |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

U drugom testu MiniCPM Live je prepoznao novu boju u svih šest pokušaja sa učitanim modelom. Medijana do tekstualnog odgovora bila je 1,31 s. U odvojenoj sesiji **Memory Saver** je smanjio najveću izmerenu potrošnju memorije servera sa 11,47 na 9,89 GiB. [Lokalni časovi i rezultat modela](../latency.md#local-models) · [Ravi rezultati](../benchmarks/)

## Troškovi

Opensky je besplatan. Ugrađene komande i lokalni modeli nemaju API troškove. ChatGPT koristi kvotu za Codex. Procene u američkim dolarima polaze od 30 glasovnih komandi od šest sekundi na sat, jedne radnje i naknadnog zahteva po komandi i nove sesije nakon svake tri komande.

| Sprema | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuta deljenja na sat | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuta deljenja na sat | $3.08 | $15.39 | $24.63 |

Oba reda za Gemini Live računaju istih 30 komandi. Cena zavisi od toga koliko dugo između komandi ostaviš uključeno deljenje mikrofona i ekrana. [Cene i pretpostavke](../costs.md)

## Rešavanje problema i privatnost

- Ako se lenta ne otvara, koristite meni na talinu da biste proverili preskok klaviature. Hiperland može prihvatiti defoltne ključeve. Sledite Omarchy vodič i testirajte prekid za zaustavljanje pre delegacije desktop akcija. [Linuks vodič](../linux.md)
- Ako ne uspete da kliknete, da pišete ili da ulazite, proverite dozvole na makosu i potrebnim nastolnim alatima na Linuksu. Proba protiv praznog dokumenta i proverite upoređivanje ukazatelя ako koristite skaliranje displeja. Na Linuksu, Opensky može primetiti pokret ukaznika tokom zadatka, ali ne može pouzdano otkriti kada počnete da pišete.
- Ako je lista prazna, pokreni lokalni server i klikni **Refresh**. Ako vidiš **Text only**, proveri Whisper i dozvolu za mikrofon. Za MiniCPM oslobodi memoriju koju zauzimaju drugi veliki modeli i sačekaj prvo učitavanje.
- Dostavnici oblaka mogu dobiti snimke ekrana, audio ili transkripte, u zavisnosti od veze. Lokalne službe koriste adrese za povratak. Drugi softver na računaru može se pretstaviti lokalnim serverom, a zaustavljen proces MiniCPM može ostaviti privremeni medijski datoteke iza sebe. [Bezbednost i privatnost](../../SECURITY.md)

<a name="build-from-source"></a>

## Kompajliranje iz izvornog koda

Koristite Node.js 24 i npm. Na Linuksu, prvo instalirajte računske alate. [Linuks vodič](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komanda | Cilj |
| --- | --- |
| `npm run check` | Proverite formatiranje i pokrenute oflajn testove. |
| `npm run smoke` | Pokušajte izolovan grafički test sa sintetičnim ekranom podataka i bez modela poziva. |
| `npm run test:gemini` | Izmeri zahtev za Život Blizaca sa simulisanim radnim stopom. Mogu se primene troškove za API-a. [Uputstva za testiranje](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Probajte lokalni model protiv skrinšota uzorka. [Lokalni referentni pokazateli](../latency.md#local-models) |
| `npm run pack` | Izgradite i pregledajte nepakovanu aplikaciju za trenutni operativni sistem. |
| `npm run dist` | Izgradite instalatere i arhive za ciljni sistem. |

Kada prijavite grešku, uključite svoj operativni sistem, ulaz koji ste pokušali i šta se dogodilo. U vodič koji doprinosi objašnjava draйvere za desktop, prepoznavanje komanda, sesije modeli i provere puštanja. [Izvesti problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Ulogajući vodič](../../CONTRIBUTING.md)

## Licenca

MIT licenca dozvoljava korišćenje, izmenu i izradu sopstvenih verzija Openskyja. Nisu potrebni nalog za Opensky ni privatni server. Usluge i modeli trećih strana imaju sopstvene uslove. [MIT](../../LICENSE) · [Promerni krediti](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
