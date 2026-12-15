[← Kielet](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · suomi

Ohjaa tietokonettasi puheella tai kirjoittamalla. Opensky on kokeellinen avoimen lähdekoodin vaihtoehto, jonka esikuvana on [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Pyydä Openskyä osoittamaan videopuhelun mykistyspainiketta tai lataamaan kuva, jossa on sormuksia. Sovellus voi avata ohjelmia, napsauttaa, kirjoittaa ja toimia useassa ikkunassa macOS:ssä, Windowsissa ja Linuxissa. Projekti alkoi kokeena siitä, kuinka lähelle Skydive-esittelyn nopeutta julkisilla rajapinnoilla pääsee. Sovellus, testit ja paketit tehtiin Codexissa GPT-6.3 Astra -mallilla. Voit itse valita pyyntösi käsittelevän mallin. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Lataus ja asennus

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Kääntäminen lähdekoodista](#build-from-source)

| Alusto | Lasketaan | Asennus |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Avaa Macissa DMG-tiedosto ja vedä Opensky kansioon **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Suorita Windowsissa `Setup.exe`. Lähetettävän ZIP:n osalta otetaan koko kansion ja käynnistetään `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Asenna Linuxissa tarvittavat työkalut, pura paketti ja suorita `./opensky`. [Linux-ohje](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Tarkista päivitykset kohdasta **Settings → Preferences → Check for Updates** tai ilmaisinalueelta. Halutessasi voit ottaa käyttöön päivittäisen GitHub-tarkistuksen. Sovellus voi asentaa päivityksen macOS:ssä ja Linuxin AppImage-paketissa. Päivitä `tar.gz` käsin.

macOS- ja Windows-lataukset on allekirjoitettu. Apple on vahvistanut Mac-sovelluksen ja levykuvan notarointipalvelussaan. Linuxissa asennetaan alla oleva X11-työkalu tai noudatetaan Omarchy-ohjeen kokeellisen Hyprland-tuen yhdellä aktiivisella näyttöllä. Muita Wayland-tietokoneita ei tueta. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Esittely

[![Opensky ostaa äänen kautta Linuxissa](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

Esittelyssä Opensky löytää JB Hi-Fi -kaupasta vaaleanpunaisen Instax Mini 13 -kameran, avaa arvostelun ja lisää kameran pyydettäessä ostoskoriin. Tallenne tehtiin Linuxissa ChatGPT:llä ja GPT-6.3 Astran Fast-tilalla. Suoritus kesti 73 sekuntia. 33 sekunnin videosta on poistettu taukoja ja siihen on lisätty synteettinen kertojaääni ja musiikkia. [Katso tekstitettynä](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Toinen esittely · 3:40 · 2048 → LibreOffice → Excalidraw → taustakuva](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Toinen esittely · 3:40 · 2048 → LibreOffice → Excalidraw → taustakuva](https://anilkumara9.github.io/astradesk/#stargazing)

## Ensimmäinen käynnistys

Kokeile ilman tiliä. Valitse **Skip for now**, kirjoita `label Hei` ja paina <kbd>Enter</kbd>. Tervehdys näkyy hetken näytöllä.

1. **Connection** — Valitse palveluntarjoaja ja malli käyttöönotossa tai kohdassa **Settings**. Opensky voi tunnistaa aiemman määrityksen tai Codexin kautta tehdyn ChatGPT-kirjautumisen. Ilman määrityksiä se tarjoaa ensimmäisenä Gemini 4 Liveä. Etsi puhekäyttöön merkintä **Voice** tai **Live audio + video**.
2. **Continue → Check all permissions** — Salli Macissa **Accessibility** ja **Screen Recording** ja avaa Opensky uudelleen pyydettäessä. Salli puhetta varten **Microphone**. Windowsissa sovellus ei voi ohjata korotetuin oikeuksin käynnistettyjä ikkunoita. Linuxissa se tarkistaa työkalut.
3. **Start listening** / **Use text only** — Valitse puhe tai teksti. Tallenna tekstimallin asetukset painamalla **Save changes**. Palveluntarjoaja ja malli näkyvät syöttökentän alla, ja niitä voi vaihtaa kohdasta **Settings → Connection**.

Valitse Macissa **Settings → Permissions → Microphone → Allow**. Jos olet evännyt luvan, salli Opensky macOS:n asetuksissa kohdassa **Privacy & Security → Microphone**. Sulje sovellus kokonaan ja avaa se uudelleen.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Avaa palkki pikanäppäimellä tai ilmaisinalueelta. Palkki siirtyy pois tieltä sovelluksen toimiessa. Jos pikanäppäin on varattu, vaihda sitä kohdassa **Preferences**.

> [!IMPORTANT]
> **Stop** — Lopeta istunto palkista tai ilmaisinalueen valikosta. Gemini Live ja MiniCPM Live lähettävät mikrofonin ääntä ja ensisijaisen näytön kuvaa myös hiljaisuuden aikana. MiniCPM käsittelee lähetteen paikallisesti. **Listen automatically on launch** — Kun asetus on käytössä, jakaminen alkaa heti Opensky-sovelluksen avautuessa. Sulje yksityiset ikkunat ja seuraa toimintoja. [Yksityisyys ja tietolähteet](../../SECURITY.md)

<kbd>Esc</kbd> — Keskeytä tehtävä painamalla kerran ja piilota palkki painamalla uudelleen sekunnin sisällä. Omarchyssa käytä oppaan kelluvan ikkunan sääntöjä ja pikanäppäimiä. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Kieli ja paikalliset komennot

**Settings → Connection → Language** — Valitse kielesi lyhyille ääniohjeille ja vastauksille tai käytä automaattista havaintoa kieleen vaihtamiseksi. **Automatic** · [Kääntäminen lähdekoodista](#build-from-source) · [Kielivalinta](../screenshots/languages.png)

Kokeile näitä komentoja kirjoittamalla ne palkkiin. Niihin ei tarvita mallia. `Vieritä alas` · `Vieritä ylös` · `Avaa laskin` · `Avaa selain`

Kirjoita käsky suoraan baariin, jotta voit ohittaa mallin. Pysäyttäkää kaikki live-sessiot ja lopettakaa näytön ja mikrofonin virtaukset. Ensimmäisessä testissä käytetään tyhjää asiakirjaa tai liukuvaa sivua.

| Tyyppi | Tulos |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Avaa työpöytäsi käytettävissä oleva sovellus. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Käänny näppärin alle. |
| `click` · `type Hello` | Klikkaa osoitteeseen tai kirjoita aktiiviseen sovellukseen. Paina Enter, jotta lähetät. |
| `press primary+a` · `select all` | Valitse kaikki Käsky+A Mac-ohjelmassa tai Ctrl+A Windowsissa ja Linuxissa. |
| `next tab` · `zoom in` · `bold the selection` | Käytä sovelluksen klaviattorit. |
| `open downloads` | **Downloads** |
| `label Hei` | Näytä väliaikainen merkki. |
| `screenshot` · `record 3` | Vaihda levylevylle näytönkuva tai tallenna hiljainen WebM elokuvien tai videoiden kansiossa. Nauhoitus kestää 1-15 sekuntia. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Pitemmät pyynnöt riippuvat mallista. Käytä monikielistä Whisperia offline-puheessa, kun se tukee kieltä. Kuiskaus voi väärin kuulla puhetta ja tunnettava käsky voi toimia välittömästi, joten pysy näppärillä. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Kirjoita pyyntö</td><td>Kysy ääneen .</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Valitse yhteys ja malli</td><td>Tarkista työpöydän ja mikrofonin käyttöoikeudet</td></tr>
</table>

Näissä näytönkuvissa näkyvät macOS:n esimerkit. Luvatarkastukset vaihtelevat käyttöjärjestelmästä riippuen. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Yhteyden valinta

**Settings → Connection** — Gemini Live on hyödyllinen, kun näytö muuttuu puhettaessa. Jos Codex on jo allekirjoittanut ChatGPT:n, äänimalli voi käyttää suunnitelman käyttöoikeutta ilman erillisiä API-luottoja. Valitse paikallinen vaihtoehto modellin lataamisen jälkeen, jotta voit työskennellä offline-tilassa.

| Yhteys | Miten se toimii ja mitä tarvitset |
| --- | --- |
| ChatGPT · Codex | Lähettää lyhyen ääniklipin ja näytön kuvan taukojen jälkeen. Kirjoita sisään ChatGPT:n kanssa ja valitse puhelun äänimallin. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Lähetä äänen ja näytön päivityksiä käyttämällä alla olevaa oletusmallia. `gemini-4-live` · [Google Gemini API-avain](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Lähetä äänen ja näytön päivityksiä OpenRouterin kautta. Avain tarvitsee reaaliaikaista pääsyä. `google/gemini-3.8-live` · [OpenRouter API-avain](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Se lähettää äänen ja näytön, kun puhelu alkaa, sekä uuden kuvan lopussa, jos näytö muuttuu. Käytä OpenAI-API-avainta, jolla on reaaliaikainen pääsy. Tämä laskutetaan erikseen ChatGPT:stä. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Lähettää tekstiä ja kuvakaappauksen tarvittaessa. Käytä puhekomentoihin paikallista Whisperiä. Oletusmalli käyttää kalliimpaa hintatasoa. `google/gemini-4-neon-fast` · [Portti API: n avain](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Lähetä tekstipyyntö tai äänioikeus, jossa on näytönkuva. Valitse malli, joka tukee kuvia ja työkaluja, ja tarkista äänen tuki ennen puhetta. `google/gemini-4-neon` · [Mallikataloogi](https://openrouter.ai/models) |
| Ollama | Käyttää asennettavaa paikallista näkömallia. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Käyttää tämän tietokoneen Studio -sovelluksessa ladattua näkyvyysmallia. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Kokeile paikallista mikrofonia ja näyttöä. Vastaukset tekstissä ilman toista mallia tai API-avainta. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky pitää koodeksin valmiina pyyntöjen välissä. GPT-6.3 Astra:n kaltaisten tukemattomien mallien avulla nopeimmat asetukset lyhentävät käskyn päättyvän pauksen 360-260 ms:stä ja voivat käyttää enemmän käyttöoikeutta. Pidempien lauseiden keskeytysten osalta käytä oletusarvoista Codex-asetuksia. Epäonnistunut pyyntö ei siirty maksulliseen API-laskuun. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Aloita jakaminen mikrofonin ohjauksella. Pysähdys päättyy molemmille virroksille. Tekstimuodi lähettää kuvia pyynnöstä ja vastaukset näkyvät paikoissa.
- **OpenAI Realtime** — Valitse tai kirjoita mallin tunnus. Säilytetty malli on ensisijainen ympäristömuuttuja. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Lisää API-avain kohdassa **Settings → Connection** ja valitse malli, joka tukee kuvia ja työkalukutsuja. Käynnistä puhetta varten Whisper ja valitse **Refresh**. Ääni pysyy tietokoneellasi. Vercel ja valittu palveluntarjoaja saavat litteroinnin ja kuvakaappaukset, kun mallia tarvitaan. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Liitä API-avain kohdassa **Settings** tai aseta ympäristömuuttuja ennen käynnistystä. Molemmat OpenRouter-yhteydet käyttävät samaa avainta. Palveluntarjoajan vaihto poistaa automaattisen kuuntelun käytöstä. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Paikalliset mallit

Laita ensin malli tiedostot. Paikalliset palvelut toimivat erikseen Openskystä ja voivat toimia ilman internet- tai API-maksuja asettamisen jälkeen. Opensky yhdistyy paikalliseen koneeseen eikä siirty pilvipalveluntarjoajalle, jos paikallinen palvelimella ei toimi. [Täydellinen paikallinen käyttöohje](../local.md)

- **Ollama** — Käynnistä Ollama ja poista sen pilvitoiminnot käytöstä. Lataa kuvia tukeva malli, valitse se kohdasta **Settings → Connection → Ollama** ja tallenna muutokset. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Lataa Macin tai Windowsin MonstarX Studiossa kuvamalli, esimerkiksi 4-bittinen Qwen4 35B-A3B. Pidä verkkojako pois käytöstä. Kun vaihdat mallia, valitse Openskyssä **Refresh**. Poista Studio 0.6.0:ssa **Memory Saver** käytöstä kuvia varten. `127.0.0.1:8080`
- **Whisper** — Alla olevat komennot kääntävät whisper.cpp:n ja lataavat monikielisen `base`-mallin (148 Mt). `small`-malli vie 488 Mt. Tarvitset vähintään Node.js 22.18:n, CMake- ja C++-työkalut sekä curlin ja tarin. Palvelin on testattu Apple Siliconilla. Windows- ja Linux-versiot ovat kokeellisia. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Jätä palvelin käyntiin. Valitse kohdasta **Settings → Connection** Ollama, MonstarX Studio tai Vercel AI Gateway ja paina **Refresh**. Odota, että **Whisper ready** tulee näkyviin. Salli mikrofonin käyttö ja kokeile vierityskomentoa. Jos litterointi vastaa sisäistä komentoa, Opensky ohittaa kuvakaappauksen ja kuvamallin. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Suorita seuraavat komennot kloonatussa Studio-repositoriossa. Mallin tiedostot vievät noin 6,8 Gt. Valitse **MiniCPM Live** ja paina **Start listening**. Palvelin saa sekunnin ääntä ja yhden JPEG-kuvan kerrallaan myös hiljaisuudessa. Vastaus on tekstiä. **Stop** päättää istunnon ja vapauttaa mallin muistista **Memory Saver** -tilassa. Pysäytä palvelin päätteessä näppäinyhdistelmällä <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Viive ja arkkitehtuuri

Opensky käsittelee paikallisia käskyjä suoraan. Muissa pyyntöissä se kuvaa näyttöä, kun valittu yhteys tarvitsee kuvan. Tekniikan artikkelissa selitetään näytösvalintapäätöstä, miksi useat mallit näyttivät unohtaneen saman tarkistuslaatikon ja miten live-audio- ja videotestit suoritettiin. [Sisällä Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Simuloidun työpöydän tausta vaihtui sinisestä punaiseksi kesken äänitteen. Gemini Live vastasi kaikissa kahdeksassa kokeessa punainen, neljä kertaa mallia kohti. Taulukossa ovat oikeiden API-kutsujen mediaanit synteettistä puhetta käyttäen. Yhteys avataan kerran istunnossa. Toinen aika alkaa puheen päättyessä ja päättyy ensimmäiseen toimintopyyntöön ennen napsautusta tai näppäinpainallusta.

| Elävä malli | Yhteys sekunnissa | Puhelun loppu toiminnaksi sekunnissa. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google rajoittaa Gemini Liven videon yhteen kuvaan sekunnissa. Testeissä ensimmäinen toimintopyyntö tuli vasta puheen päätyttyä. Skydive mittaa ajan uuden tiedon ilmestymisestä napsautukseen, joten tuloksia ei voi verrata suoraan. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Videojen rajoitus](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testimenetelmä ja tiedot](../latency.md)

Kun Whisper oli jo valmiiksi ladattu 48 Gt:n M3 Max -koneella, vierityskomento vei puheen lopusta toimintopyyntöön 369 ms ja toistossa 309 ms. Kuvakaappausta ei tarvittu. Avoimella palkilla 20 `label`-ajon mediaani Apple Siliconilla oli 7,7 ms ja 95. persentiili 10,1 ms kerroksen päivitykseen asti, ennen näytön virkistymistä.

Seuraavassa olevissa testeissä vaadittiin näkömalleja osoittamaan seitsemän ohjausta. Aika alkaa muistissa olevasta kuvasta ja päättyy, kun Opensky tarkistaa ehdotetun merkkin. Myös kohteen ohi menneet yritykset lasketaan mukaan.

| Näynmalli | Keskimääräinen sekunnissa | Merkit kohteen sisällä |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

MiniCPM Live tunnisti toisessa testissä uuden värin kaikilla kuudella yrityksellä, kun malli oli jo ladattu. Tekstivastauksen mediaani oli 1,31 s. Erillisessä istunnossa **Memory Saver** vähensi palvelimen mitattua muistihuippua 11,47:stä 9,89 GiB:iin. [Paikalliset mallien ajoitukset ja pisteet](../latency.md#local-models) · [Raaka-aineet](../benchmarks/)

## Kustannukset

Opensky on ilmainen. Paikallisista malleista ja sisäisistä komennoista ei peritä API-maksuja. ChatGPT käyttää Codex-kiintiötäsi. Arviot ovat Yhdysvaltain dollareina. Oletuksena on 30 kuuden sekunnin puhekomentoa tunnissa, yksi toiminto ja jatkopäivitys komentoa kohti sekä uusi istunto kolmen komennon välein.

| Yhteys | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuutin jakaminen tunnissa | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuuttia jakamista tunnissa | $3.08 | $15.39 | $24.63 |

Molemmilla Gemini Live -riveillä on samat 30 komentoa. Hinta riippuu siitä, kuinka pitkään mikrofoni ja näyttö ovat jaettuina komentojen välissä. [Hinnat ja oletukset](../costs.md)

## Vianmääritys ja tietosuoja

- Jos panee ei avaudu, tarkista näppäilylähdytys laatikossa. Hyprland voi havaita oletus avaimet. Seuraa Omarchy- oppaan ja testaa pysäyttämispisteen ennen työpöytätoimien siirtämistä. [Linux-ohje](../linux.md)
- Jos klikkaukset, kirjoittaminen tai tallentaminen epäonnistuvat, tarkista käyttöoikeudet macOSissa ja tarvittavat työpöydän työkalut Linuxissa. Kokeile tyhjässä asiakirjassa ja tarkista näyttölaitteen asennus, jos näytön mittakaava käytetään. Linuxissa Opensky voi havaita osoittajan liikkuvuutta tehtävän aikana, mutta ei voi luotettavasti havaita, kun aloitat kirjoittaa.
- Jos mallilista on tyhjä, käynnistä paikallinen palvelin ja valitse **Refresh**. Jos näkyvissä on **Text only**, tarkista Whisper ja mikrofonin käyttöoikeus. Vapauta MiniCPM:lle muistia sulkemalla muut suuret mallit ja odota ensilatauksen valmistumista.
- Pilvipalveluntarjoajat voivat vastaanottaa näytön, äänen tai transkriptien, riippuen yhteydestä. Paikalliset palvelut käyttävät kierroksen osoitteita. Muita tietokoneen ohjelmistoja voi esittää paikallista palvelimen, ja pysähtynyt MiniCPM-prosessi voi jättää väliaikaisia media-tiedostoja. [Turvallisuus ja yksityisyys](../../SECURITY.md)

<a name="build-from-source"></a>

## Kääntäminen lähdekoodista

Käytä Node.js 24 ja npm. Linuxissa asennetaan ensin työpöytävälineet. [Linux-ohje](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komentaja | Tavoitteena |
| --- | --- |
| `npm run check` | Tarkista muotoilu ja suorittaa offline-testit. |
| `npm run smoke` | Käynnistä erillinen graafinen testi, jossa on synteettisiä näytötietoja ja ei ole mallipuheita. |
| `npm run test:gemini` | Mittauta Gemini Live-pyyntö simuloidulla työpöydällä. API-maksuja voidaan soveltaa. [Testiohjeet](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Kokeile paikallista mallia näytönkuviin nähden. [Paikalliset vertailuarvot](../latency.md#local-models) |
| `npm run pack` | Rakenna ja tarkista pakattu sovellus nykyiseen käyttöjärjestelmään. |
| `npm run dist` | Rakenna asentajat ja arkistoja kohdejärjestelmälle. |

Ilmoittaessasi virheen, sisälly operaatiosysteemisi, yritetty sisällö ja mitä tapahtui. Toimittajan oppaan sisältyvä ohje selittää työpöytäpotilaita, käskyn tunnistamista, mallien istuntoja ja vapautuskontrolloja. [Ilmoittakaa ongelma](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Toimittajan ohje](../../CONTRIBUTING.md)

## Lisenssi

MIT-lisenssi sallii Opensky-sovelluksen käytön, muokkaamisen ja omien versioiden tekemisen. Opensky-tiliä tai yksityistä taustapalvelua ei tarvita. Kolmansien osapuolten palveluihin ja malleihin sovelletaan niiden omia ehtoja. [MIT](../../LICENSE) · [Vertailukrediitit](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
