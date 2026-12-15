[← ഭാഷകൾ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · മലയാളം

[ഡൗൺലോഡ്](#download) · [വേഗത്തിൽ തുടങ്ങാം](#quick-start) · [കണക്ഷനും മോഡലും](#connections) · [സ്വന്തം കമ്പ്യൂട്ടറിൽ പ്രവർത്തിപ്പിക്കുക](#local) · [പ്രതികരണവേഗം](#latency) · [ചെലവ്](#costs) · [സോഴ്സ് കോഡിൽനിന്ന് നിർമിക്കുക](#build-from-source)

Opensky എന്നത് macOS, Windows, Linux ഡെസ്ക്ടോപ്പ് ശബ്ദത്തിലൂടെയോ എഴുത്തിലൂടെയോ നിയന്ത്രിക്കാനുള്ള പരീക്ഷണാത്മക ഓപ്പൺ സോഴ്സ് ആപ്പാണ്. വീഡിയോ കോളിനിടെ “മൈക്ക് ഓഫ് ചെയ്യാനുള്ള ബട്ടൺ കാണിക്കൂ” എന്നും ഗാലറിയിൽ “മോതിരങ്ങളുള്ള ചിത്രം ഡൗൺലോഡ് ചെയ്യൂ” എന്നും പറഞ്ഞുനോക്കൂ. ആപ്പുകൾ തുറക്കാനും ക്ലിക്ക് ചെയ്യാനും ടൈപ്പ് ചെയ്യാനും പല വിൻഡോകളിൽ പ്രവർത്തിക്കാനും ഇതിനു കഴിയും. [OpenAI Skydive](https://openai.com/index/meet-skydive/) ഡെമോയുടെ വേഗം കണ്ടപ്പോൾ പൊതുവായ API ഉപയോഗിച്ച് കാത്തിരിപ്പ് എത്രമാത്രം കുറയ്ക്കാമെന്ന് പരീക്ഷിച്ചു. Codex-ൽ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ഉപയോഗിച്ച് ആപ്പും ടെസ്റ്റുകളും മൂന്നു പ്ലാറ്റ്ഫോമിനും വേണ്ട പാക്കേജുകളും നിർമിച്ചു. പ്രവർത്തിപ്പിക്കുമ്പോൾ മോഡൽ നിങ്ങൾക്ക് തിരഞ്ഞെടുക്കാം.

<a id="download"></a>

## ഡൗൺലോഡ്

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** വഴിയോ ട്രേ വഴിയോ അപ്ഡേറ്റ് പരിശോധിക്കുക. വേണമെങ്കിൽ **Check GitHub daily for updates** ഓൺ ചെയ്യുക. Mac-ലും Linux AppImage-ലും ആപ്പിൽനിന്ന് അപ്ഡേറ്റ് ചെയ്യാം. `tar.gz` കൈയോടെ അപ്ഡേറ്റ് ചെയ്യുക.

| OS | ഡൗൺലോഡ് | ഇൻസ്റ്റാൾ ചെയ്യുക |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG തുറന്ന് Opensky **Applications** ഫോൾഡറിലേക്ക് വലിച്ചിടുക. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | ഇൻസ്റ്റാളർ പ്രവർത്തിപ്പിക്കുക. ZIP ഉപയോഗിച്ചാൽ ഫോൾഡർ മുഴുവൻ അൺസിപ്പ് ചെയ്ത് `Opensky.exe` തുറക്കുക. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage-ന് `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [ഡെസ്ക്ടോപ്പ് ഉപകരണങ്ങൾ](../linux.md) ഇൻസ്റ്റാൾ ചെയ്ത് ആർക്കൈവ് പുറത്തെടുത്ത് `./opensky` പ്രവർത്തിപ്പിക്കുക. |

Mac, Windows ഡൗൺലോഡുകൾ ഡിജിറ്റൽ ഒപ്പിട്ടവയാണ്. Mac ആപ്പും ഡിസ്ക് ഇമേജും Apple നോട്ടറൈസ് ചെയ്തു. Omarchy / Hyprland പിന്തുണ പരീക്ഷണഘട്ടത്തിലാണ്. ഒരു ഡിസ്പ്ലേ മാത്രം സജീവമാക്കുക. X11-ൽ `xdotool` ഉപയോഗിക്കുന്നു.

## സംസാരിച്ച് സാധനം വാങ്ങുക

JB Hi-Fi-യിൽ പിങ്ക് Instax Mini 13 കണ്ടെത്താനും റിവ്യൂ തുറക്കാനും ക്യാമറ കാർട്ടിലേക്ക് ചേർക്കാനും ആവശ്യപ്പെട്ടു. വാങ്ങുന്നതിനു മുമ്പ് പ്രവൃത്തി അവസാനിച്ചു. അടിക്കുറിപ്പുകളുള്ള വീഡിയോ 33 സെക്കൻഡാണ്. Linux-ൽ ChatGPT, GPT-6.3 Astra **Fast** എന്നിവ ഉപയോഗിച്ച യഥാർഥ പ്രവർത്തനം 73 സെക്കൻഡ് എടുത്തു. വീഡിയോയിൽ കാത്തിരിപ്പ് വെട്ടിക്കുറച്ച് കൃത്രിമ ശബ്ദവും സംഗീതവും ചേർത്തു. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![സംസാരിച്ച് സാധനം വാങ്ങുക](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![ഡെസ്ക്ടോപ്പ് ഡെമോ · 3 മിനിറ്റ് 40 സെക്കൻഡ് · 2048 → LibreOffice → Excalidraw → വാൾപേപ്പർ](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[ഡെസ്ക്ടോപ്പ് ഡെമോ · 3 മിനിറ്റ് 40 സെക്കൻഡ് · 2048 → LibreOffice → Excalidraw → വാൾപേപ്പർ](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## വേഗത്തിൽ തുടങ്ങാം

അക്കൗണ്ടില്ലാതെ പരീക്ഷിക്കാൻ **Skip for now** തിരഞ്ഞെടുക്കുക. `label നമസ്കാരം` ടൈപ്പ് ചെയ്ത് <kbd>Enter</kbd> അമർത്തുക. സ്ക്രീനിൽ താൽക്കാലികമായി ഒരു ലേബൽ കാണും.

1. ശബ്ദത്തിൽ നിർദേശം നൽകാനോ സ്ക്രീനിനെപ്പറ്റി ചോദിക്കാനോ **Connection** തുറക്കുക. Google AI Studio കീ ഉണ്ടെങ്കിൽ **Gemini 4 Live** ആദ്യം ലഭിക്കും. നേരത്തേ ക്രമീകരിച്ച സേവനമോ Codex-ലെ ChatGPT സൈൻ-ഇന്നോ ആപ്പ് കണ്ടെത്തും. ശബ്ദത്തിനായി **Voice** അല്ലെങ്കിൽ **Live audio + video** ഉള്ള മോഡൽ തിരഞ്ഞെടുക്കുക.
2. **Continue → Check all permissions** തിരഞ്ഞെടുക്കുക. Mac-ൽ **Accessibility**, **Screen Recording** എന്നിവ അനുവദിക്കുക. ആവശ്യപ്പെട്ടാൽ ആപ്പ് വീണ്ടും തുറക്കുക. Windows-ൽ അഡ്മിൻ അധികാരത്തിലുള്ള വിൻഡോകൾ നിയന്ത്രിക്കാനാവില്ല. Linux-ൽ ഉപകരണങ്ങൾ പരിശോധിക്കും. ശബ്ദത്തിന് **Microphone** അനുമതി നൽകുക.
3. **Start listening** അല്ലെങ്കിൽ **Use text only** തിരഞ്ഞെടുക്കുക. എഴുത്ത് മോഡലിൽ **Save changes** അമർത്തുക. ഇൻപുട്ടിനു താഴെ മോഡൽ കാണും, **Settings → Connection** വഴി മാറ്റാം. <kbd>Ctrl</kbd> + <kbd>Space</kbd> അമർത്തുക അല്ലെങ്കിൽ ട്രേയിൽ നിന്ന് **Show Opensky** തിരഞ്ഞെടുക്കുക. പ്രവൃത്തി നടക്കുമ്പോൾ ബാർ ഒഴിഞ്ഞുമാറും. മറ്റൊരു ആപ്പിന് അതേ ഷോർട്ട്കട്ട് ഉണ്ടെങ്കിൽ **Preferences** നോക്കുക.

Mac-ൽ **Settings → Permissions → Microphone → Allow** തിരഞ്ഞെടുക്കുക. നേരത്തേ അനുമതി നിഷേധിച്ചെങ്കിൽ macOS-ലെ **Privacy & Security → Microphone**-ൽ Opensky-യെ അനുവദിക്കുക. ആപ്പ് പൂർണമായി അടച്ച് വീണ്ടും തുറക്കുക.

> [!IMPORTANT]
> ബാറിലോ ട്രേയിലോ ഉള്ള **Stop** സെഷൻ അവസാനിപ്പിക്കും. ഗ്ലോബൽ ഷോർട്ട്കട്ട് പ്രവർത്തിച്ചാൽ <kbd>Esc</kbd> പ്രവൃത്തി നിർത്തും, ഒരു സെക്കൻഡിനുള്ളിൽ വീണ്ടും അമർത്തിയാൽ ബാർ മറയും. Hyprland-ൽ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> എന്നതിന് `opensky --stop` നൽകാം. **Gemini Live, MiniCPM Live എന്നിവ നിശ്ശബ്ദതയിലും മൈക്കും പ്രധാന സ്ക്രീനും പങ്കിടുന്നു.** MiniCPM ഈ കമ്പ്യൂട്ടറിൽത്തന്നെ പ്രോസസ് ചെയ്യുന്നു. **Listen automatically on launch** പ്രവർത്തിപ്പിച്ചാൽ ആപ്പ് തുറക്കുമ്പോൾ പങ്കിടൽ തുടങ്ങും. സ്വകാര്യ വിൻഡോകൾ അടച്ച് പ്രവർത്തനങ്ങൾ നിരീക്ഷിക്കുക. കഴിഞ്ഞ ക്ലിക്കുകളോ ടൈപ്പിങ്ങോ **Stop** വഴി പഴയപടിയാകില്ല.

[Opensky · Security](../../SECURITY.md)

### മലയാളത്തിൽ ഉപയോഗിക്കുക

**Settings → Connection → Language** തുറക്കുക. ഭാഷകൾ മാറിമാറി ഉപയോഗിക്കുന്നെങ്കിൽ **Automatic** വെക്കുക. ഹ്രസ്വ ശബ്ദനിർദേശങ്ങൾക്കും മറുപടികൾക്കും മലയാളം തിരഞ്ഞെടുക്കാം. `താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ` · `മുകളിലേക്ക് സ്ക്രോൾ ചെയ്യൂ` · `കാൽക്കുലേറ്റർ തുറക്കൂ` · `ബ്രൗസർ തുറക്കൂ` ടൈപ്പ് ചെയ്താൽ പ്രാദേശികമായി പ്രവർത്തിക്കും. സങ്കീർണ അഭ്യർഥനകളും ശബ്ദഭാഷയും മോഡലിനെ ആശ്രയിക്കുന്നു.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## സ്ക്രീൻഷോട്ടുകൾ

സ്ക്രീൻഷോട്ടുകളിൽ macOS-ഉം ഉദാഹരണ ഡാറ്റയുമാണ്. അനുമതി പരിശോധന സിസ്റ്റമനുസരിച്ച് മാറും. ഷോർട്ട്കട്ട്, മൗസിന്റെ വേഗം, സ്വന്തം നിർദേശങ്ങൾ എന്നിവ **Preferences**-ൽ മാറ്റുക.

| വേഗത്തിൽ തുടങ്ങാം | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## കണക്ഷനും മോഡലും

| **Settings → Connection** | കണക്ഷനും മോഡലും | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex-ൽ ChatGPT ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക. സംസാരം നിർത്തുമ്പോൾ ഓഡിയോ ക്ലിപ്പും സ്ക്രീൻഷോട്ടും അയക്കും. ശബ്ദത്തിന് **Voice** മോഡൽ തിരഞ്ഞെടുക്കുക. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | ഓഡിയോയും സ്ക്രീൻ മാറ്റങ്ങളും സ്ട്രീം ചെയ്യും. ഡിഫോൾട്ട് `gemini-4-live`. എഴുത്ത് മോഡിൽ ആവശ്യമുള്ളപ്പോൾ ചിത്രം അയക്കും. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | ഡിഫോൾട്ട് `gpt-realtime-2.1`; ചെറിയ നിർദേശങ്ങൾക്ക് mini പരീക്ഷിക്കുക. സംസാരിച്ചു തുടങ്ങിയപ്പോൾ സ്ക്രീൻഷോട്ട് അയക്കും. നിർത്തുമ്പോഴേക്കും സ്ക്രീൻ മാറിയാൽ പുതിയത് അയക്കും. ChatGPT-യിൽനിന്ന് വേറെ ബിൽ. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | വാചകവും ആവശ്യമായ സ്ക്രീൻഷോട്ടും അയക്കും. ഡിഫോൾട്ട് `google/gemini-4-neon-fast`-ന് ഉയർന്ന നിരക്കാണ്. ചിത്രവും ടൂൾ കോളുകളും സ്വീകരിക്കുന്ന മോഡൽ അല്ലെങ്കിൽ `provider/model` തിരഞ്ഞെടുക്കുക. Whisper ശബ്ദം ഈ കമ്പ്യൂട്ടറിൽ എഴുത്താക്കും. വാചകവും ചിത്രങ്ങളും Vercel-നും മോഡൽ ദാതാവിനും ലഭിക്കും. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | ലഭ്യമെങ്കിൽ ഡിഫോൾട്ട് `google/gemini-4-neon`. ചിത്രങ്ങളും ടൂൾ കോളുകളും സ്വീകരിക്കുന്ന മോഡൽ തിരഞ്ഞെടുക്കുക. ശബ്ദത്തിന് **Voice** നോക്കുക. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT-യ്ക്ക് **Sign in** അല്ലെങ്കിൽ `codex login` ഉപയോഗിക്കുക. Opensky Codex-നെ തയ്യാറാക്കി നിർത്തുന്നു. പിന്തുണയുള്ള മോഡലുകളിൽ **Fast**, **Ultrafast** എന്നിവ കമാൻഡ് അവസാനിപ്പിക്കുന്ന ഇടവേള 360 ms-ൽനിന്ന് 260 ms ആക്കും, കൂടുതൽ ക്വോട്ട ഉപയോഗിച്ചേക്കാം. വാക്യത്തിനിടയിൽ നിർത്തുന്നെങ്കിൽ **Use Codex settings** വെക്കുക. അഭ്യർഥന പരാജയപ്പെട്ടാൽ പണമുള്ള API-യിലേക്ക് മാറില്ല. കീ സെറ്റിങ്ങിൽ നൽകുക അല്ലെങ്കിൽ തുറക്കുംമുമ്പ് `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY` സജ്ജമാക്കുക. രണ്ടു OpenRouter കണക്ഷനും ഒരേ കീ. സേവനം മാറ്റിയാൽ തനിയെ കേൾക്കൽ ഓഫാകും.

<a id="local"></a>

## സ്വന്തം കമ്പ്യൂട്ടറിൽ പ്രവർത്തിപ്പിക്കുക

- **Ollama.** Ollama തുടങ്ങി `ollama pull qwen3-vl:2b-instruct` പ്രവർത്തിപ്പിക്കുക, **Settings → Connection** വഴി മോഡൽ തിരഞ്ഞെടുക്കുക. ഡിഫോൾട്ട് വിലാസം `127.0.0.1:11434`. ഓഫ്‌ലൈനിനായി Ollama ക്ലൗഡ് സൗകര്യങ്ങൾ ഓഫ് ചെയ്യുക.
- **MonstarX Studio.** Mac അല്ലെങ്കിൽ Windows-ലെ Studio-യിൽ ചിത്രം സ്വീകരിക്കുന്ന മോഡൽ ലോഡ് ചെയ്യുക. നെറ്റ്‌വർക്ക് പങ്കിടൽ ഓഫ് ചെയ്ത് ലോക്കൽ API പോർട്ട് `8080` നിലനിർത്തുക. Opensky-യിൽ **MonstarX Studio** തിരഞ്ഞെടുത്ത് **Refresh** അമർത്തി സേവ് ചെയ്യുക. Studio 0.6.0-ൽ ചിത്രത്തിന് **Memory Saver** ഓഫ് ചെയ്യുക.
- **Whisper.** താഴെയുള്ള കമാൻഡുകൾക്ക് Node.js 22.18+ അല്ലെങ്കിൽ 24, CMake, C++ ഉപകരണങ്ങൾ, curl, tar വേണം. ബഹുഭാഷാ `base` മോഡൽ 148 MB ആണ്. സെറ്റപ്പിൽ `--small` ചേർത്താൽ 488 MB മോഡൽ കിട്ടും. സെർവർ പ്രവർത്തിപ്പിച്ച് **Refresh** അമർത്തി **Whisper ready** നോക്കുക. തിരിച്ചറിഞ്ഞ വാചകം ഉൾപ്പെടുത്തിയ കമാൻഡുമായി പൊരുത്തപ്പെട്ടാൽ സ്ക്രീൻഷോട്ടോ വിഷൻ മോഡലോ വേണ്ട. Whisper തെറ്റായി കേൾക്കാം, **Stop** അമർത്താൻ തയ്യാറായിരിക്കുക.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Studio സോഴ്സ് ഫോൾഡറിൽ താഴെയുള്ള കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കുക. മോഡൽ ഏകദേശം 6.8 GB ആണ്. **MiniCPM Live** തിരഞ്ഞെടുത്ത് സ്ക്രീനിനെക്കുറിച്ച് എഴുത്തിൽ മറുപടി നേടുക. നിശ്ശബ്ദതയിലും ഓരോ സെക്കൻഡിലും ഓഡിയോയും JPEG-യും പ്രാദേശിക സെർവറിലേക്ക് പോകും. ഡെസ്ക്ടോപ്പ് നിയന്ത്രണത്തിന് വിഷൻ മോഡലും Whisper-ഉം ഉപയോഗിക്കുക. **Stop** സെഷൻ അടയ്ക്കും, `--memory-saver` ഉപയോഗിച്ചാൽ മോഡൽ മെമ്മറിയിൽനിന്ന് മാറ്റും. <kbd>Ctrl</kbd> + <kbd>C</kbd> വഴി സെർവർ നിർത്തുക.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## പ്രതികരണവേഗം

ആപ്പ് എപ്പോൾ സ്ക്രീൻ പകർത്തുന്നു, ഒരേ ചെക്ക്ബോക്സ് പല മോഡലുകൾക്കും തെറ്റിയത് എന്തുകൊണ്ട്, തത്സമയ ഓഡിയോയും വീഡിയോയും പരീക്ഷിച്ചപ്പോൾ എന്തു മനസ്സിലായി എന്നിവ ഞാൻ എഴുതിയിട്ടുണ്ട്. [സാങ്കേതിക ലേഖനം](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive പ്രവർത്തിക്കുന്നതിനിടെയും കേൾക്കുകയും കാണുകയും ചെയ്യുന്നു. പൂർണ ഡെസ്ക്ടോപ്പ് സെഷനുള്ള OpenAI-യുടെ പൊതു API കണ്ടെത്താനായില്ല. Gemini Live പ്രവർത്തനത്തിനിടെ മാറ്റങ്ങൾ സ്വീകരിക്കും. വീഡിയോ സെക്കൻഡിൽ ഒരു ഫ്രെയിം വരെയാണ്. Opensky ആദ്യം ഉൾപ്പെടുത്തിയ കമാൻഡ് പരിശോധിച്ച് ആവശ്യമെങ്കിൽ സ്ക്രീൻ പകർത്തുന്നു.

സംസാരത്തിനിടെ കൃത്രിമ സ്ക്രീൻ നീലയിൽനിന്ന് ചുവപ്പാക്കി. എട്ടു ശ്രമങ്ങളിലും ചുവപ്പ് തിരിച്ചറിഞ്ഞു. Gemini 4 Live, Gemini 3.8 Live എന്നിവ കണക്റ്റ് ചെയ്യാനുള്ള മധ്യകം 0.83, 3.47 സെക്കൻഡ്, സംസാരം തീർന്നതുമുതൽ ആദ്യ പ്രവർത്തന അഭ്യർഥന വരെ 1.31, 1.16 സെക്കൻഡായിരുന്നു. കൃത്രിമ ശബ്ദവും യഥാർഥ API-യും ഉപയോഗിച്ചു. ക്ലിക്കിനും ടൈപ്പിങ്ങിനും മുമ്പ് സമയം നിർത്തി.

48 GB M3 Max-ൽ തയ്യാറാക്കിയ Whisper സ്ക്രോൾ അഭ്യർഥന 369 ms-ലും ആവർത്തനത്തിൽ 309 ms-ലും നൽകി. സ്ക്രീൻഷോട്ട് എടുത്തില്ല. ചിത്രം മെമ്മറിയിൽ ഉള്ളപ്പോൾ തുടങ്ങി സ്ഥാനം പരിശോധിക്കുന്നതുവരെയുള്ള മധ്യകവും ഏഴിൽ ശരിയായ സ്ഥാനങ്ങളും പട്ടികയിലുണ്ട്. തെറ്റിയ ശ്രമങ്ങളുടെ സമയവും ഉൾപ്പെടുത്തി.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live തയ്യാറായ ആറു ടെസ്റ്റിലും പുതിയ നിറം കണ്ടെത്തി. എഴുത്ത് മറുപടിയുടെ മധ്യകം 1.31 സെക്കൻഡ്. മറ്റൊരു പരീക്ഷണത്തിൽ **Memory Saver** അളന്ന പരമാവധി മെമ്മറി 11.47-ൽനിന്ന് 9.89 GiB ആക്കി.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ചെലവ്

Opensky സൗജന്യമാണ്. ഉൾപ്പെടുത്തിയ കമാൻഡുകൾക്കും ലോക്കൽ മോഡലുകൾക്കും API ഫീസില്ല. ChatGPT Codex ക്വോട്ട ഉപയോഗിക്കുന്നു. USD കണക്ക് മണിക്കൂറിൽ ആറു സെക്കൻഡ് വീതമുള്ള 30 വോയ്സ് കമാൻഡ്, ഒന്നിന് ഒരു പ്രവൃത്തിയും അതിനു ശേഷമുള്ള മറുപടിയും, മൂന്നിന് ഒരു പുതിയ സെഷൻ എന്നിങ്ങനെയാണ്. Gemini Live-ലെ രണ്ടു കണക്കിനും കമാൻഡുകളുടെ എണ്ണം തുല്യം, പങ്കിടൽ സമയം വേറെ.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## ഉൾപ്പെടുത്തിയ കമാൻഡുകൾ

സ്ക്രീനോ മൈക്കോ പങ്കിടുന്നെങ്കിൽ ആദ്യം **Stop** അമർത്തുക. `open calculator`, `open files`, `open browser` ലഭ്യമായ ആപ്പുകൾ തുറക്കും. `scroll down`, `scroll up 400`, `scroll down a little` പോയിന്ററിന് താഴെ സ്ക്രോൾ ചെയ്യും.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` പരീക്ഷിക്കുക. `click` <kbd>Enter</kbd> വഴി അയക്കുക. `type Hello` സജീവ ആപ്പിൽ ടൈപ്പ് ചെയ്യും. `press primary+a` Mac-ൽ Command+A, Windows-ലും Linux-ലും Ctrl+A അയക്കും. `label Look here` താൽക്കാലിക ലേബൽ കാണിക്കും.

`screenshot` ക്ലിപ്പ്ബോർഡിലെ ഉള്ളടക്കത്തെ സ്ക്രീൻ ചിത്രമാക്കി മാറ്റും. `record 3` Movies അല്ലെങ്കിൽ Videos-ൽ ശബ്ദമില്ലാത്ത WebM സേവ് ചെയ്യും, 1–15 സെക്കൻഡ് തിരഞ്ഞെടുക്കാം. Apple Silicon Mac-ൽ ബാർ തുറന്ന് 20 തവണ `label` പരീക്ഷിച്ചപ്പോൾ സ്ക്രീൻ പുതുക്കുന്നതിനു മുമ്പുള്ള മധ്യകം 7.7 ms, 95-ാം പെർസെൻ്റൈൽ 10.1 ms.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## പ്രശ്നപരിഹാരം

ക്ലിക്ക് സ്ഥാനം തെറ്റിയാൽ ശൂന്യ ഡോക്യുമെന്റിൽ ഡിസ്പ്ലേ സ്കേലും ഫോക്കസും പരിശോധിക്കുക. Hyprland-ന് XWayland, `grim`, `wtype`, `wlrctl` ആവശ്യമാണ്. മറ്റു Wayland ഡെസ്ക്ടോപ്പുകൾ ഇതുവരെ നിയന്ത്രിക്കാനാവില്ല. Linux ട്രേയ്ക്ക് സ്റ്റാറ്റസ് സേവനവും കീ സേവ് ചെയ്യാൻ Secret Service അല്ലെങ്കിൽ KWallet-ഉം വേണം. മോഡൽ പട്ടിക ശൂന്യമെങ്കിൽ സെർവർ തുടങ്ങി **Refresh** അമർത്തുക. **Text only** കണ്ടാൽ Whisper പരിശോധിക്കുക. Omarchy-യിൽ ആദ്യം നിർത്താനുള്ള ഷോർട്ട്കട്ട് പരിശോധിച്ച് സാധാരണ ഉപയോക്താവായി പ്രവർത്തിപ്പിക്കുക.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## സോഴ്സ് കോഡിൽനിന്ന് നിർമിക്കുക

Node.js 24, npm ഉപയോഗിക്കുക. Linux-ൽ ആദ്യം [ഡെസ്ക്ടോപ്പ് ഉപകരണങ്ങൾ](../linux.md) ഇൻസ്റ്റാൾ ചെയ്യുക.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ഫോർമാറ്റും ഓഫ്‌ലൈൻ ടെസ്റ്റും, `npm run smoke` കൃത്രിമ സ്ക്രീനുള്ള വേറിട്ട ഗ്രാഫിക്കൽ ടെസ്റ്റ്, `npm run pack` ഇൻസ്റ്റാളറില്ലാത്ത ആപ്പ്, `npm run dist` ഇൻസ്റ്റാളർ പാക്കേജുകൾ നിർമിക്കും. `npm run test:local -- ollama` ലോക്കൽ മോഡൽ പരീക്ഷിക്കും. `npm run test:gemini` യഥാർഥ API ഉപയോഗിക്കും, പണം ഈടാക്കിയേക്കാം.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky സ്വതന്ത്ര പദ്ധതിയാണ്. [MIT ലൈസൻസ്](../../LICENSE) പ്രകാരം ഉപയോഗിക്കാം, മാറ്റാം, ഫോർക്കു ചെയ്യാം. Opensky അക്കൗണ്ടോ സ്വകാര്യ സെർവറോ വേണ്ട. മറ്റു സേവനങ്ങൾക്കും മോഡലുകൾക്കും അവരുടേതായ നിബന്ധനകളുണ്ട്. [പരീക്ഷണത്തിൽ പങ്കെടുത്തവർ](../../demo/README.md#credits).

© 2026 Saad Kamal
