[← 언어 목록](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · 한국어

[다운로드](#download) · [빠른 시작](#quick-start) · [연결과 모델 선택](#connections) · [로컬에서 실행하기](#local) · [응답 속도](#latency) · [비용](#costs) · [소스에서 빌드하기](#build-from-source)

Opensky는 음성이나 텍스트로 macOS, Windows, Linux 데스크톱을 조작하는 실험적인 오픈 소스 앱입니다. 화상 통화에서 “음소거 버튼을 가리켜 줘”, 사진을 보면서 “고리가 있는 사진을 내려받아 줘”라고 요청해 보세요. 앱을 열고 여러 창에서 마우스 클릭과 키보드 입력을 할 수 있습니다. [OpenAI Skydive](https://openai.com/index/meet-skydive/) 데모의 반응 속도에 영감을 얻어 공개 API로 어디까지 지연을 줄일 수 있는지 실험했습니다. Codex의 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)로 앱과 테스트를 작성하고 응답 속도를 개선하며 세 플랫폼용 배포 파일을 만들었습니다. 실행할 때 원하는 모델을 선택하세요.

<a id="download"></a>

## 다운로드

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** 또는 트레이에서 업데이트를 확인하세요. **Check GitHub daily for updates**는 선택 사항입니다. Mac과 Linux AppImage는 앱에서 업데이트를 설치할 수 있습니다. `tar.gz`는 수동으로 업데이트하세요.

| OS | 다운로드 | 설치 |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG를 열어 Opensky를 **Applications** 폴더로 끌어다 놓습니다. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | 설치 파일을 실행합니다. ZIP은 폴더 전체를 압축 해제한 뒤 `Opensky.exe`를 실행합니다. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage를 사용한다면 `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [데스크톱 도구](../linux.md)를 설치하고 압축을 푼 디렉터리에서 `./opensky`를 실행합니다. |

Mac과 Windows 다운로드 파일은 서명되었습니다. Apple은 Mac 앱과 디스크 이미지도 공증했습니다. Hyprland 지원은 실험 단계이며 디스플레이를 하나만 활성화해야 합니다. X11에는 `xdotool`이 필요합니다.

## 음성으로 쇼핑하기

저는 Opensky에 JB Hi-Fi에서 분홍색 Instax Mini 13을 찾고 리뷰를 연 다음 카메라를 장바구니에 담아 달라고 요청했습니다. 주문은 하지 않았습니다. 자막이 있는 영상은 33초입니다. Linux에서 ChatGPT와 GPT-6.3 Astra **Fast**로 실행하는 데 73초가 걸렸습니다. 영상에서는 대기 시간을 줄이고 합성 음성과 음악을 넣었습니다. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![음성으로 쇼핑하기](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![데스크톱 데모 · 3분 40초 · 2048 → LibreOffice → Excalidraw → 배경 화면](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[데스크톱 데모 · 3분 40초 · 2048 → LibreOffice → Excalidraw → 배경 화면](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## 빠른 시작

계정 없이 시험하려면 **Skip for now**를 선택하고 `label 안녕하세요`를 입력한 후 <kbd>Enter</kbd>를 누릅니다. 화면에 잠시 라벨이 나타납니다.

1. 음성이나 화면에 관한 질문을 사용하려면 설정에서 **Connection**을 엽니다. Google AI Studio 키가 있으면 기본 모델은 **Gemini 4 Live**입니다. 설정된 서비스나 Codex의 ChatGPT 로그인도 감지합니다. 설정이 없으면 Gemini 4 Live를 먼저 제안합니다. 음성에는 **Voice** 또는 **Live audio + video**가 표시된 모델을 고릅니다.
2. **Continue → Check all permissions**를 선택합니다. Mac에서는 **Accessibility**와 **Screen Recording**을 허용하고 필요하면 앱을 다시 엽니다. Windows에서 관리자 권한으로 실행된 창은 조작할 수 없습니다. Linux에서는 데스크톱 도구가 있는지 검사합니다. 음성 사용 시 **Microphone**을 허용합니다.
3. **Start listening** 또는 **Use text only**를 고르고 텍스트 모델은 **Save changes**를 선택합니다. 입력란 아래에서 모델을 확인하고 **Settings → Connection**에서 변경할 수 있습니다. <kbd>Ctrl</kbd> + <kbd>Space</kbd> 또는 트레이의 **Show Opensky**로 명령 막대를 엽니다. 조작 중에는 막대가 화면을 가리지 않습니다. 단축키가 겹치면 **Preferences**를 확인하세요.

Mac에서 **Settings → Permissions → Microphone → Allow**를 선택하세요. 이전에 권한을 거부했다면 macOS의 **Privacy & Security → Microphone**에서 Opensky를 허용한 뒤 앱을 완전히 종료하고 다시 여세요.

> [!IMPORTANT]
> 명령 막대나 트레이의 **Stop**으로 세션을 종료합니다. 전역 단축키가 작동하면 <kbd>Esc</kbd>를 눌러 작업을 멈추고 1초 안에 다시 눌러 막대를 숨깁니다. Hyprland에서는 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>에 `opensky --stop`을 연결할 수 있습니다. **Gemini Live와 MiniCPM Live는 말하지 않아도 마이크와 주 화면을 공유합니다.** MiniCPM은 로컬에서 처리합니다. **Listen automatically on launch**를 켜면 실행 즉시 공유가 시작됩니다. 개인 정보가 보이는 창을 닫고 작업을 지켜보세요. 이미 실행한 클릭이나 입력은 **Stop**으로 되돌릴 수 없습니다.

[Opensky · Security](../../SECURITY.md)

### 한국어로 사용하기

**Settings → Connection → Language**에서 **Automatic**으로 언어 전환을 허용하거나, 짧은 음성 명령과 답변에 한국어를 지정합니다. `아래로 스크롤해 줘` · `위로 스크롤` · `계산기 열어 줘` · `브라우저 열어 줘`를 입력하면 모델 호출 없이 실행할 수 있습니다. 복잡한 요청과 음성은 모델의 언어 지원에 따릅니다.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 화면 둘러보기

macOS에서 예시 데이터로 촬영한 화면입니다. 권한 검사는 운영 체제마다 다릅니다. **Preferences**에서 단축키, 마우스 속도, 사용자 지정 지시를 바꿀 수 있습니다.

| 빠른 시작 | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## 연결과 모델 선택

| **Settings → Connection** | 연결과 모델 선택 | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex에 ChatGPT로 로그인합니다. 발화가 멈추면 음성 클립과 스크린샷을 보내며, 음성은 **Voice** 모델에서 지원합니다. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | 오디오와 화면 업데이트를 실시간으로 보내며 기본 모델은 `gemini-4-live`입니다. 답변은 막대에 표시되고 텍스트 모드에서는 필요할 때 화면 이미지를 보냅니다. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | 기본 모델은 `gpt-realtime-2.1`입니다. 짧은 요청에는 mini도 사용할 수 있습니다. 사용자가 말할 때 화면을 찍고, 발화가 끝날 때 화면이 바뀌었다면 다시 전송합니다. ChatGPT 구독과 별도로 청구됩니다. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | 텍스트와 필요한 화면 이미지를 전송합니다. 기본값은 더 비싼 요금제의 `google/gemini-4-neon-fast`입니다. 이미지와 도구 호출을 지원하는 모델이나 원하는 `provider/model` ID를 선택합니다. Whisper가 음성을 기기에서 받아쓰고 Vercel과 모델 제공업체에 텍스트와 화면 이미지를 전송합니다. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | 사용 가능하면 `google/gemini-4-neon`이 기본값입니다. 이미지와 도구를 지원하는 모델을 선택합니다. 음성을 쓰려면 **Voice** 표시를 확인하세요. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

**Sign in** 또는 `codex login`으로 로그인하세요. Opensky는 Codex를 준비 상태로 유지합니다. 지원 모델의 **Fast**와 **Ultrafast**는 발화 종료를 판단하는 무음 구간을 360 ms에서 260 ms로 줄이며 사용량 한도를 더 빨리 소진할 수 있습니다. 말하다가 쉬는 편이라면 **Use Codex settings**를 선택하세요. 요청이 실패해도 유료 API로 전환되지 않습니다. 설정에 키를 넣거나 실행 전에 `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`를 지정하세요. OpenRouter 연결 두 가지는 키를 공유합니다. 서비스를 바꾸면 자동 듣기가 꺼집니다.

<a id="local"></a>

## 로컬에서 실행하기

- **Ollama.** Ollama를 시작하고 `ollama pull qwen3-vl:2b-instruct`를 실행한 뒤 **Settings → Connection**에서 모델을 고릅니다. 기본 주소는 `127.0.0.1:11434`입니다. 오프라인에서는 Ollama의 클라우드 기능을 끄세요.
- **MonstarX Studio.** Mac이나 Windows의 Studio에 이미지 입력을 지원하는 모델을 올립니다. 네트워크 공유를 끄고 로컬 API 포트 `8080`을 사용합니다. Opensky에서 **MonstarX Studio**를 선택하고 **Refresh**를 누른 뒤 저장합니다. Studio 0.6.0에서 이미지를 쓰려면 **Memory Saver**를 꺼야 합니다.
- **Whisper.** 아래 명령에는 Node.js 22.18+ 또는 24, CMake, C++ 도구 체인, curl, tar가 필요합니다. 다국어 `base` 모델은 148 MB이며 설치에 `--small`을 추가하면 488 MB 모델을 받습니다. 서버를 켜고 **Refresh**를 눌러 **Whisper ready**를 확인합니다. 받아쓴 문장이 내장 명령과 일치하면 스크린샷과 시각 모델 호출을 생략합니다. 잘못 인식한 명령이 실행될 수 있으니 **Stop**을 누를 수 있도록 가까이에서 시험하세요.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Studio 소스 폴더에서 아래 명령을 실행합니다. 모델 파일은 약 6.8 GB입니다. Opensky에서 **MiniCPM Live**를 고르면 변하는 화면에 대해 질문하고 텍스트로 답변을 받을 수 있습니다. 침묵 중에도 초마다 음성과 JPEG를 로컬 서버에 보냅니다. 데스크톱을 조작하려면 시각 모델에 Whisper를 연결하세요. **Stop**은 세션을 종료하며 `--memory-saver`를 사용했으면 모델도 해제합니다. 터미널 서버는 <kbd>Ctrl</kbd> + <kbd>C</kbd>로 끝냅니다.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## 응답 속도

앱이 화면을 캡처하는 시점, 여러 모델이 같은 체크박스를 놓친 이유, 실시간 오디오와 영상을 시험하며 알아낸 내용을 글로 정리했습니다. [개발 이야기](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive는 작업 중에도 화면과 소리를 관찰합니다. 제작 당시 저는 OpenAI의 전체 데스크톱 세션용 공개 API를 찾지 못했습니다. Gemini Live는 작업 중에도 오디오와 화면을 전송하지만 영상은 초당 한 프레임이어서 변화가 도착하는 데 최대 약 1초가 걸립니다. Opensky는 먼저 내장 명령을 확인하고 필요한 경우에만 화면을 캡처합니다.

모의 화면을 발화 도중 파란색에서 빨간색으로 바꿨을 때 두 모델이 각각 네 번 모두 빨간색을 골랐습니다. Gemini 4 Live의 연결 중앙값은 0.83초, 발화 종료부터 첫 동작 요청까지 1.31초입니다. Gemini 3.8 Live의 경우 3.47초, 1.16초입니다. 합성 음성과 실제 API를 사용했으며 클릭과 입력 이전에 계측을 마쳤습니다. Skydive의 클릭 속도와는 다른 지표입니다.

48 GB M3 Max에서 예열한 Whisper로 스크롤을 요청했을 때 369 ms, 두 번째는 309 ms가 걸렸습니다. 두 번 모두 화면 캡처를 생략했습니다. 아래 표는 화면의 일곱 컨트롤을 가리키는 데 걸린 중앙값과 명중 횟수입니다. 이미지가 메모리에 있는 상태에서 위치를 검증할 때까지 재며, 빗나간 시도도 포함했습니다.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live는 예열된 여섯 차례에 화면의 새 색을 맞혔습니다. 텍스트 응답 중앙값은 1.31초였습니다. 별도 세션에서 Studio **Memory Saver**는 측정된 서버 메모리 최고치를 11.47 GiB에서 9.89 GiB로 줄였습니다.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 비용

Opensky는 무료입니다. 내장 명령과 로컬 모델에는 API 비용이 없으며 ChatGPT는 Codex 한도를 사용합니다. 표는 한 시간에 6초짜리 음성 명령 30개, 명령당 동작과 후속 응답 각각 하나, 세 명령마다 새 세션을 가정한 미국 달러 예상치입니다. Gemini Live의 두 행은 명령 수가 같고 화면과 음성을 공유해 둔 시간이 다릅니다.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## 내장 명령

화면과 마이크를 공유 중이라면 먼저 **Stop**을 누릅니다. 명령 막대에 `open calculator`, `open files`, `open browser`를 입력하면 환경에 맞는 앱이 열립니다. `scroll down`, `scroll up 400`, `scroll down a little`은 포인터 아래를 스크롤합니다.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection`도 지원합니다. `click`은 <kbd>Enter</kbd>로 제출하면 포인터 위치를 클릭하고, `type Hello`는 활성 앱에 입력합니다. `press primary+a`는 Mac의 Command+A, Windows와 Linux의 Ctrl+A입니다. `label Look here`는 임시 라벨을 표시합니다.

`screenshot`은 클립보드 내용을 화면 이미지로 바꿉니다. `record 3`은 무음 WebM을 Movies 또는 Videos에 저장하며 1~15초를 지정할 수 있습니다. Apple Silicon Mac에서 막대를 열고 20회 `label`을 실행한 결과 제출부터 오버레이 갱신까지 중앙값 7.7 ms, 95백분위수 10.1 ms였습니다. 실제 화면을 새로 그리는 시간은 제외했습니다.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 문제 해결

클릭이 빗나가면 빈 문서에서 포인터와 화면 배율을 확인하세요. Hyprland는 `grim`, `wtype`, `wlrctl`, XWayland가 필요합니다. 다른 Wayland 환경은 데스크톱 제어를 지원하지 않습니다. Linux에서 트레이 아이콘에는 상태 알림 호스트, 키 저장에는 Secret Service 또는 KWallet이 필요합니다. 모델 목록이 비면 서버를 시작한 후 **Refresh**, **Text only**가 뜨면 Whisper를 확인합니다. Omarchy에서는 먼저 중지 단축키를 시험하고 일반 사용자로 실행하세요.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 소스에서 빌드하기

Node.js 24와 npm을 사용합니다. Linux에서는 먼저 [데스크톱 도구](../linux.md)를 설치합니다.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check`는 서식과 오프라인 테스트, `npm run smoke`는 모의 화면을 사용하는 격리 GUI 테스트, `npm run pack`은 설치 전 앱 검사, `npm run dist`는 배포 파일 생성입니다. `npm run test:local -- ollama`로 로컬 모델을 테스트할 수 있습니다. `npm run test:gemini`는 실제 API에 연결하므로 요금이 부과될 수 있습니다.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky는 독립 프로젝트로 [MIT 라이선스](../../LICENSE)에 따라 사용, 수정, 포크할 수 있습니다. Opensky 전용 계정과 비공개 백엔드는 필요 없습니다. 외부 모델과 도구, 서비스에는 자체 약관이 적용됩니다. [벤치마크 참여자](../../demo/README.md#credits).

© 2026 Saad Kamal
