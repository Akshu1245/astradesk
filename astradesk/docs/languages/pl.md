[← Języki](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · polski

Steruj komputerem głosem lub wpisuj polecenia. Opensky to eksperymentalna alternatywa z otwartym kodem źródłowym, inspirowana projektem [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Poproś Opensky o wskazanie przycisku wyciszenia mikrofonu podczas rozmowy wideo lub o pobranie zdjęcia z pierścionkami. Na macOS, Windows i Linuksie program może otwierać aplikacje, klikać, pisać i pracować w różnych oknach. Projekt powstał jako próba sprawdzenia, jak bardzo publiczne API mogą zbliżyć się do szybkości demonstracji Skydive. Aplikacja, testy i pakiety powstały dzięki GPT-6.3 Astra w Codexie. Sam wybierasz model, który przetwarza Twoje polecenia. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Pobieranie i instalacja

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Kompilacja z kodu źródłowego](#build-from-source)

| Platforma | Pobierz | Instalacja |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Na Macu otwórz plik DMG i przeciągnij Opensky do folderu **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | W Windows uruchom `Setup.exe`. Dla przenośnego ZIP, wyciągnij cały folder i uruchomić `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — W Linuksie zainstaluj potrzebne narzędzia, rozpakuj archiwum i uruchom `./opensky`. [Przewodnik Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Sprawdź aktualizacje w **Settings → Preferences → Check for Updates** lub w menu obszaru powiadomień. Możesz włączyć codzienne sprawdzanie w GitHubie. Instalacja z poziomu aplikacji działa na macOS i w AppImage dla Linuksa. Archiwum `tar.gz` zaktualizuj ręcznie.

Pliki do pobrania dla macOS i Windows są podpisane cyfrowo. Apple zweryfikowało aplikację dla Maca i obraz dysku w ramach usługi notarization. Na Linuxie zainstaluj poniższy narzędzie X11 lub śledź przewodnik Omarchy do eksperymentalnego wsparcia Hyprland z jednym aktywnym wyświetlaczem. Inne komputery nie są obsługiwane. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstracja

[![Opensky zakupy głosowe na Linuxie](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

W demonstracji Opensky znajduje różowy aparat Instax Mini 13 w sklepie JB Hi-Fi, otwiera recenzję i na polecenie dodaje aparat do koszyka. Nagranie powstało na Linuksie z ChatGPT i GPT-6.3 Astra w trybie Fast. Wykonanie zajęło 73 sekundy. W 33-sekundowym filmie usunięto przerwy oraz dodano syntetyczny głos i muzykę. [Obejrzyj z napisami](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga demonstracja · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Druga demonstracja · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](https://anilkumara9.github.io/astradesk/#stargazing)

## Pierwsze uruchomienie

Bez konta wybierz **Skip for now**, wpisz `label Cześć` i naciśnij <kbd>Enter</kbd>. Zobaczysz powitanie.

1. **Connection** — Wybierz dostawcę i model podczas konfiguracji lub w **Settings**. Opensky może wykryć istniejącą konfigurację lub logowanie do ChatGPT przez Codex. Bez konfiguracji najpierw proponuje Gemini 4 Live. Do poleceń głosowych szukaj **Voice** lub **Live audio + video**.
2. **Continue → Check all permissions** — Na Macu zezwól na **Accessibility** i **Screen Recording**. Otwórz Opensky ponownie, jeśli pojawi się taka prośba. Do poleceń głosowych włącz **Microphone**. W Windows program nie może sterować oknami z podwyższonymi uprawnieniami. W Linuksie sprawdzi wymagane narzędzia.
3. **Start listening** / **Use text only** — Wybierz głos lub tekst. Ustawienia modelu tekstowego zapisz przyciskiem **Save changes**. Dostawca i model są widoczni pod polem wpisywania i można ich zmienić w **Settings → Connection**.

Na Macu wybierz **Settings → Permissions → Microphone → Allow**. Jeśli dostęp został wcześniej odrzucony, zezwól Opensky na używanie mikrofonu w ustawieniach macOS **Privacy & Security → Microphone**. Zamknij aplikację całkowicie i uruchom ją ponownie.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Wyświetl pasek skrótem lub z menu w obszarze powiadomień. Podczas pracy pasek usuwa się z widoku. W razie konfliktu zmień skrót w **Preferences**.

> [!IMPORTANT]
> **Stop** — Zakończ sesję z paska lub z menu w obszarze powiadomień. Gemini Live i MiniCPM Live przesyłają dźwięk z mikrofonu oraz obraz z głównego ekranu także wtedy, gdy milczysz. MiniCPM przetwarza strumień lokalnie. **Listen automatically on launch** — Po włączeniu tej opcji udostępnianie rusza od razu przy otwarciu Opensky. Zamknij prywatne okna i obserwuj wykonywane działania. [Prywatność i przepływy danych](../../SECURITY.md)

<kbd>Esc</kbd> — Naciśnij raz podczas zadania, aby je przerwać, i drugi raz w ciągu sekundy, aby ukryć pasek. W Omarchy użyj reguł pływającego okna i skrótów opisanych w przewodniku. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Język i polecenia lokalne

**Settings → Connection → Language** — Wybierz język dla krótkich poleceń głosowych i odpowiedzi lub użyj automatycznego wykrywania, aby zmienić język. **Automatic** · [Kompilacja z kodu źródłowego](#build-from-source) · [Wybór języka](../screenshots/languages.png)

Wpisz te przykłady w pasku, aby wykonać polecenia bez modelu. `Przewiń w dół` · `Przewiń w górę` · `Otwórz kalkulator` · `Otwórz przeglądarkę`

Wpisz polecenie bezpośrednio do pasku, aby pominąć model. Przestań każdą sesję na żywo, aby zakończyć transmisję ekranu i mikrofonu. W pierwszym badaniu należy użyć pusty dokument lub stronę przesuwalną.

| Rodzaj | Wynik |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otwórz aplikację dostępną na komputerze. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Przewiń pod wskaźnikiem. |
| `click` · `type Hello` | Kliknij wskaźnik lub wpisz do aktywnej aplikacji. Naciśnij Enter, aby przesłać. |
| `press primary+a` · `select all` | Wybierz wszystkie za pomocą polecenia + A na Mac lub Ctrl + A na Windows i Linux. |
| `next tab` · `zoom in` · `bold the selection` | Użyj skrótów klawiatury aplikacji. |
| `open downloads` | **Downloads** |
| `label Cześć` | Pokaż tymczasową etykietę. |
| `screenshot` · `record 3` | Wymienić tablicę klipową zdjęciem ekranu lub zapisać ciche WebM w folderze Filmy lub Filmy. Nagrywanie wspiera 1 do 15 sekund. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dłuższe żądania zależą od modelu. W przypadku mowy offline użyj wielojęzycznego Whisper, gdy obsługuje język. Whisper może źle usłyszeć mowę, a rozpoznawana polecenie może działać natychmiast, więc zostań przy klawiaturze. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Wpisz żądanie</td><td>Zapytaj głośno.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Wybierz połączenie i model</td><td>Sprawdź uprawnienia do komputera i mikrofonu</td></tr>
</table>

Te zdjęcia ekranu pokazują przykłady danych na macOS. Kontrole zezwoleń różnią się w zależności od systemu operacyjnego. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Wybór połączenia

**Settings → Connection** — Gemini Live jest przydatny, gdy ekran zmienia się podczas rozmowy. Jeśli Codex jest już zalogowany do ChatGPT, model głosowy może korzystać z kwoty planu bez oddzielnych kredytów API. Wybierz lokalną opcję po pobraniu modelu do pracy offline.

| Połączenie | Jak to działa i czego potrzebujesz |
| --- | --- |
| ChatGPT · Codex | Wysyła krótki klip głosowy i zdjęcie ekranu po przerwie. Zarejestruj się w ChatGPT i wybierz model głosowy. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Strumienie aktualizacji dźwiękowych i ekranu za pomocą domyślnego modelu poniżej. `gemini-4-live` · [Klucz API Google Gemini](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Strumienie aktualizacji dźwiękowych i ekranu za pośrednictwem OpenRouter. Klucz potrzebuje dostępu w czasie rzeczywistym. `google/gemini-3.8-live` · [Klucz API OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Przesyłuje dźwięk i wysyła zdjęcie ekranu w momencie rozpoczęcia rozmowy, a na końcu nowy obraz, jeśli ekran się zmieni. Użyj klucza API OpenAI z dostępem w czasie rzeczywistym. To jest fakturowane oddzielnie od ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | W razie potrzeby przesyła tekst i zrzut ekranu. Do poleceń głosowych użyj lokalnego Whispera. Model domyślny ma wyższą stawkę. `google/gemini-4-neon-fast` · [Klucz API wejścia](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Wysyła wniosek tekstowy lub klip głosowy z zdjęciem ekranu. Wybierz model, który obsługuje obrazy i połączenia z narzędziami, a przed użyciem mowy sprawdź, czy obsługuje głos. `google/gemini-4-neon` · [Katalog modeli](https://openrouter.ai/models) |
| Ollama | Korzysta z zainstalowanego modelu lokalnego widzenia. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Używa modelu widzenia załadowanego w aplikacji Studio na tym komputerze. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperymentalny lokalny mikrofon i strumień ekranu. Odpowiedzi w tekście bez drugiego modelu lub klucza API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky trzyma kodeks gotowy między prośbami. Przy obsługiwanych modelach, takich jak GPT-6.3 Astra, szybsze ustawienia skracają przerwę kończącą polecenie z 360 do 260 ms i mogą wykorzystać więcej z Twojego uprawnień. W przypadku dłuższych przerw w zdaniach użyj domyślnych ustawień Kodeksu. Nieudany wniosek nie przechodzi na płatne fakturowanie API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Zacznij dzielić się z kontrolą mikrofonu. Stop kończy obie strumienie. Tryb tekstu wysyła obrazy na żądanie, a odpowiedzi pojawiają się w pasku.
- **OpenAI Realtime** — Wybierz lub wprowadź identyfikator modelu. Zapisywany model ma pierwszeństwo nad zmienną środowiska. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Wklej klucz API w **Settings → Connection** i wybierz model obsługujący obrazy oraz wywołania narzędzi. Do poleceń głosowych uruchom Whisper i kliknij **Refresh**. Dźwięk pozostaje na komputerze. Gdy potrzebny jest model, Vercel i wybrany dostawca otrzymują transkrypcję i zrzuty ekranu. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Wklej klucz API w **Settings** lub ustaw zmienną środowiskową przed uruchomieniem. Oba rodzaje połączenia z OpenRouter używają jednego klucza. Zmiana dostawcy wyłącza automatyczny nasłuch. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Modele lokalne

Zabierz najpierw pliki modelowe. Usługi lokalne działają oddzielnie od Opensky i mogą działać bez opłat za internet lub API po zainstalowaniu. Opensky łączy się z lokalną maszyną i nie przechodzi na dostawcę chmury w przypadku awarii lokalnego serwera. [Pełny lokalny przewodnik konfiguracji](../local.md)

- **Ollama** — Uruchom Ollama i wyłącz funkcje chmurowe. Pobierz model obsługujący obrazy, wybierz go w **Settings → Connection → Ollama** i zapisz ustawienia. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Na Macu lub w Windows załaduj w MonstarX Studio model obsługujący obrazy, na przykład 4-bitowy Qwen4 35B-A3B. Pozostaw udostępnianie przez sieć wyłączone. Po zmianie modelu kliknij **Refresh** w Opensky. W Studio 0.6.0 wyłącz **Memory Saver**, aby korzystać z obrazów. `127.0.0.1:8080`
- **Whisper** — Poniższe polecenia kompilują whisper.cpp i pobierają wielojęzyczny model `base` (148 MB). Model `small` zajmuje 488 MB. Potrzebujesz Node.js 22.18 lub nowszego, CMake, narzędzi C++, curl i tar. Serwer sprawdzono na Apple Silicon. Wersje dla Windows i Linuksa są eksperymentalne. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Zostaw uruchomiony serwer. W **Settings → Connection** wybierz Ollama, MonstarX Studio lub Vercel AI Gateway i kliknij **Refresh**. Sprawdź, czy widać **Whisper ready**. Włącz dostęp do mikrofonu i wypróbuj przewijanie. Jeśli transkrypcja odpowiada poleceniu wbudowanemu, Opensky pomija zrzut ekranu i model wizyjny. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Uruchom poniższe polecenia w sklonowanym repozytorium Studio. Pliki modelu zajmują około 6,8 GB. Wybierz **MiniCPM Live** i kliknij **Start listening**. Serwer otrzymuje po sekundzie dźwięku i jednym obrazie JPEG, także podczas ciszy. Odpowiedzi pojawiają się w postaci tekstu. **Stop** kończy sesję i zwalnia model z pamięci w trybie **Memory Saver**. Zatrzymaj serwer w terminalu za pomocą <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Opóźnienia i architektura

Opensky bezpośrednio obsługuje lokalne polecenia. W przypadku innych żądań gra ekran, gdy wybrane połączenie potrzebuje obrazu. Artykuł inżynieryjny wyjaśnia decyzję o zdjęciu ekranu, dlaczego kilka modeli wydawało się przegapić tę samą skrzynkę sprawdzania oraz jak przeprowadzono testy audio i wideo na żywo. [Wewnątrz Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Na symulowanym pulpicie tło zmieniło się z niebieskiego na czerwone w połowie nagrania. Gemini Live w każdej z ośmiu prób odpowiedział „czerwony”, po cztery próby na model. Tabela pokazuje mediany rzeczywistych wywołań API z mową syntetyczną. Połączenie jest nawiązywane raz na sesję. Drugi pomiar trwa od zakończenia mowy do pierwszego żądania akcji przed kliknięciem lub naciśnięciem klawisza.

| Model na żywo | Połączenie w sekundach | Koniec mowy do akcji w sekundy |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ogranicza wideo Gemini Live do jednej klatki na sekundę. W testach pierwsze żądanie akcji pojawiało się po zakończeniu mowy. Skydive mierzy czas od pojawienia się nowej informacji do kliknięcia, więc wyników nie da się porównać bezpośrednio. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Ograniczenie wideo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metoda badań i dane](../latency.md)

Z już wczytanym Whisperem na M3 Max z 48 GB pamięci przewijanie od końca wypowiedzi do żądania akcji zajęło 369 ms, a w powtórzeniu 309 ms. Zrzut ekranu nie był potrzebny. W 20 próbach z `label` na Apple Silicon przy otwartym pasku mediana do aktualizacji nakładki wyniosła 7,7 ms, a 95. percentyl 10,1 ms, przed odświeżeniem obrazu.

W poniższych testach modelowie widzenia prosili o wskazanie siedmiu elementów sterowania. Czas rozpoczyna się od obrazu w pamięci i kończy się po tym, jak Opensky sprawdza zaproponowany znak. Nieudane próby również wliczają się do wyników.

| Model widzenia | Mediana w sekundach | Znaki wewnątrz celu |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

W innym teście MiniCPM Live rozpoznał nowy kolor we wszystkich sześciu próbach z wczytanym modelem. Mediana do odpowiedzi tekstowej wyniosła 1,31 s. W osobnej sesji **Memory Saver** zmniejszył zmierzone szczytowe zużycie pamięci serwera z 11,47 do 9,89 GiB. [Lokalne harmonogramy i wyniki modeli](../latency.md#local-models) · [Wyniki surowe](../benchmarks/)

## Koszty

Opensky jest bezpłatny. Polecenia wbudowane i modele lokalne nie generują opłat za API. ChatGPT korzysta z limitu Codexa. Szacunki w dolarach amerykańskich zakładają 30 sześciusekundowych poleceń głosowych na godzinę, jedną akcję i kolejne żądanie na polecenie i nową sesję co trzy polecenia.

| Połączenie | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minut dzielenia się na godzinę | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minut dzielenia się na godzinę | $3.08 | $15.39 | $24.63 |

Oba wiersze Gemini Live zakładają te same 30 poleceń. Koszt zależy od tego, jak długo mikrofon i ekran pozostają udostępnione między poleceniami. [Ceny i założenia](../costs.md)

## Rozwiązywanie problemów i prywatność

- Jeśli pasek nie otwiera się, sprawdź skrót klawiatury za pomocą menu na talerzu. Hyprland może przechwycić domyślne klucze. Postępuj zgodnie z przewodnikiem Omarchy i sprawdź skrót do zatrzymania przed delegowaniem działań na komputerze. [Przewodnik Linux](../linux.md)
- Jeśli kliknięcia, wpisywanie lub przechwycenie nie uda się, sprawdź uprawnienia w systemie macOS i wymaganych narzędziach stacjonarnych w systemie Linux. Badanie w stosunku do pustych dokumentów i sprawdzenie wyrównania wskaźnika, jeśli używa się skalingu wyświetlacza. Na Linuxie Opensky może zauważyć ruch wskaźnika podczas wykonywania zadania, ale nie może niezawodnie wykryć, kiedy zaczynasz pisać.
- Jeśli lista modeli jest pusta, uruchom serwer lokalny i kliknij **Refresh**. Jeśli widzisz **Text only**, sprawdź Whisper i uprawnienia mikrofonu. Dla MiniCPM zwolnij pamięć zajmowaną przez inne duże modele i poczekaj na pierwsze wczytanie.
- Dostawcy usług w chmurze mogą otrzymywać zdjęcia ekranu, dźwięk lub transkrypcje, w zależności od połączenia. Lokalne usługi używają adresów zwrotnych. Inne oprogramowanie na komputerze może udawać lokalny serwer, a zatrzymany proces MiniCPM może pozostawić tymczasowe pliki multimedialne. [Bezpieczeństwo i prywatność](../../SECURITY.md)

<a name="build-from-source"></a>

## Kompilacja z kodu źródłowego

Użyj Node.js 24 i npm. Na Linuxie, najpierw zainstaluj narzędzia do pracy. [Przewodnik Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Dowództwo | Celem |
| --- | --- |
| `npm run check` | Sprawdź formatowanie i uruchomi testy offline. |
| `npm run smoke` | Uruchomić wyodrębniony test graficzny z syntetycznymi danymi ekranu i bez modelowych połączeń. |
| `npm run test:gemini` | Wymierz żądanie Gemini Live za pomocą symulowanego desktopu. Może być stosowana opłata za API. [Instrukcje badawcze](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Sprawdź lokalny model z próbkami zdjęć ekranu. [Lokalne wskaźniki odniesienia](../latency.md#local-models) |
| `npm run pack` | Stwórz i sprawdź aplikację dla obecnego systemu operacyjnego. |
| `npm run dist` | Zbuduj instalatory i archiwa dla systemu docelowego. |

Kiedy zgłaszasz błąd, włącz swój system operacyjny, dane wejściowe, które próbowałeś i co się stało. Przewodnik wyjaśnia sterowniki desktopowe, rozpoznawanie poleceń, sesje modelowe i kontrole uwalniania. [Zgłaszaj problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Przewodnik przyczyniający się](../../CONTRIBUTING.md)

## Licencja

Licencja MIT pozwala używać Opensky, wprowadzać zmiany i tworzyć własne wersje. Nie potrzeba konta Opensky ani prywatnego serwera. Modele i usługi innych dostawców mają własne warunki. [MIT](../../LICENSE) · [Kredyty referencyjne](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
