[← Idiomas](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · português

Controla o computador por voz ou texto. O Opensky é uma alternativa experimental de código aberto inspirada no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Pede ao Opensky que indique o botão para silenciar o microfone numa videochamada ou que descarregue a imagem com os anéis. Pode abrir aplicações, clicar, escrever e trabalhar em várias janelas no macOS, Windows e Linux. O projeto começou como uma experiência para perceber até que ponto as API públicas se aproximavam da velocidade da demonstração do Skydive. A aplicação, os testes e os pacotes foram feitos com GPT-6.3 Astra no Codex. Escolhes o modelo que vai processar os teus pedidos. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Transferência e instalação

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Compilação do código-fonte](#build-from-source)

| Plataforma | Descarregar | Instalação |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | No Mac, arrasta o Opensky do DMG para **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | No Windows, executa `Setup.exe`. Para o ZIP portátil, extrair toda a pasta e iniciar `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — No Linux, instala as ferramentas, descomprime o ficheiro e executa `./opensky`. [Guia de Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Procura atualizações em **Settings → Preferences → Check for Updates** ou na área de notificação. Podes ativar uma verificação diária no GitHub. A instalação pela aplicação funciona no macOS e com o AppImage no Linux. Atualiza manualmente o `tar.gz`.

Os ficheiros para macOS e Windows têm assinatura digital. A Apple verificou a aplicação para Mac e a imagem do disco através do seu serviço de notarização. No Linux, instala a ferramenta X11 abaixo ou segue o guia Omarchy para o suporte experimental Hyprland com uma ecrã ativo. Outros desktops do Wayland não têm suporte. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstração

[![Opensky compras por voz em Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

Na demonstração, o Opensky encontra uma Instax Mini 13 cor-de-rosa na JB Hi-Fi, abre uma avaliação e adiciona a câmara ao carrinho quando lhe pedem. A gravação foi feita em Linux com ChatGPT e GPT-6.3 Astra no modo Fast. A execução demorou 73 segundos. O vídeo de 33 segundos corta as pausas e acrescenta uma narração sintética e música. [Ver com legendas](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Segunda demonstração · 3:40 · 2048 → LibreOffice → Excalidraw → fundo do ambiente de trabalho](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Segunda demonstração · 3:40 · 2048 → LibreOffice → Excalidraw → fundo do ambiente de trabalho](https://anilkumara9.github.io/astradesk/#stargazing)

## Primeira execução

Sem conta, escolhe **Skip for now**, escreve `label Olá` e prime <kbd>Enter</kbd>. Verás a saudação.

1. **Connection** — Escolhe o fornecedor e o modelo durante a configuração ou em **Settings**. O Opensky pode detetar uma configuração existente ou uma sessão do ChatGPT através do Codex. Sem configuração, sugere primeiro o Gemini 4 Live. Para fala, procura **Voice** ou **Live audio + video**.
2. **Continue → Check all permissions** — No Mac, permite **Accessibility** e **Screen Recording**. Abre o Opensky de novo se o sistema pedir. Para fala, permite **Microphone**. No Windows, a aplicação não controla janelas com privilégios elevados. No Linux, verifica as ferramentas necessárias.
3. **Start listening** / **Use text only** — Escolhe voz ou texto. Para um modelo de texto, guarda com **Save changes**. O fornecedor e o modelo aparecem abaixo do campo de entrada e podem ser alterados em **Settings → Connection**.

No Mac, escolhe **Settings → Permissions → Microphone → Allow**. Se tiveres negado o acesso, permite o Opensky em **Privacy & Security → Microphone**, nas definições do macOS. Encerra a aplicação por completo e abre-a novamente.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Mostra a barra com o atalho ou no menu da área de notificação. A barra sai da frente enquanto o Opensky trabalha. Em caso de conflito, muda o atalho em **Preferences**.

> [!IMPORTANT]
> **Stop** — Termina a sessão na barra ou no menu da área de notificação. O Gemini Live e o MiniCPM Live partilham o áudio do microfone e o ecrã principal mesmo em silêncio. O MiniCPM processa a transmissão localmente. **Listen automatically on launch** — Com esta opção ativa, a partilha começa assim que abres o Opensky. Fecha as janelas privadas e acompanha as ações. [Privacidade e fluxos de dados](../../SECURITY.md)

<kbd>Esc</kbd> — Prime uma vez durante uma tarefa para a interromper e de novo dentro de um segundo para ocultar a barra. No Omarchy, segue as regras da janela flutuante e os atalhos do guia. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Idioma e comandos locais

**Settings → Connection → Language** — Escolha a sua língua para comandos de voz curtos e respostas, ou use detecção automática para trocar de idioma. **Automatic** · [Compilação do código-fonte](#build-from-source) · [Selector de línguas](../screenshots/languages.png)

Escreve estes exemplos na barra para os executares sem usar um modelo. `Desloca para baixo` · `Role para cima` · `Abra a calculadora` · `Abra o navegador`

Digite um comando diretamente na barra para pular o modelo. Pára qualquer sessão ao vivo primeiro para acabar com o ecrã e o microfone. Para o primeiro ensaio, use um documento em branco ou uma página rolagível.

| Tipo | Resultado |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Abra um aplicativo disponível no seu desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Desliza debaixo do ponteiro. |
| `click` · `type Hello` | Clique no ponteiro ou digite no aplicativo ativo. Pressione Enter para submeter. |
| `press primary+a` · `select all` | Selecione todos com Command+A no Mac ou Ctrl+A no Windows e Linux. |
| `next tab` · `zoom in` · `bold the selection` | Use os atalhos de teclado do aplicativo. |
| `open downloads` | **Downloads** |
| `label Olá` | Mostre um rótulo temporário. |
| `screenshot` · `record 3` | Substitua o clipboard com uma captura de ecrã, ou salve um WebM silencioso na pasta Filmes ou Vídeos. A gravação suporta 1 a 15 segundos. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Os pedidos mais longos dependem do modelo. Para a fala offline use Whisper multilingue quando ele suporta a linguagem. O Whisper pode ouvir mal a fala e um comando reconhecido pode agir imediatamente, por isso fique no teclado. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Digite um pedido</td><td>Pergunte alto .</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Escolha uma ligação e modelo</td><td>Verifique as permissões do desktop e do microfone</td></tr>
</table>

Estas capturas de ecrã mostram dados de exemplo no macOS. As verificações de permissão variam de acordo com o sistema operativo. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Escolha da ligação

**Settings → Connection** — O Gemini Live é útil quando a tela muda enquanto falas. Se o Codex já estiver inscrito no ChatGPT, um modelo de voz pode utilizar a dotação do plano sem créditos de API separados. Escolha uma opção local depois de baixar o modelo para trabalhar offline.

| Ligação | Como funciona e o que você precisa |
| --- | --- |
| ChatGPT · Codex | Envia um breve clipe de voz e captura de ecrã após uma pausa. Inscreva-se com o ChatGPT e escolha um modelo com capacidade de voz para a fala. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Transmite atualizações de áudio e ecrã usando o modelo padrão abaixo. `gemini-4-live` · [Google Gemini API chave](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Transmite atualizações de áudio e ecrã através do OpenRouter. A chave precisa de acesso em tempo real, atualmente em alpha. `google/gemini-3.8-live` · [Técnica de API do OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Transmite áudio e envia uma captura de ecrã quando o discurso começa, além de uma imagem fresca no final se o ecrã mudar. Use uma chave OpenAI API com acesso em tempo real. Isto é facturado separadamente do ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Envia texto e uma captura de ecrã quando necessário. Para comandos de voz, usa o Whisper local. O modelo predefinido tem uma tarifa mais elevada. `google/gemini-4-neon-fast` · [Chave de API do gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Envia uma solicitação de texto ou um clip de voz com uma captura de ecrã. Escolha um modelo que suporta imagens e chamadas de ferramentas, e verifique se há apoio à voz antes de usar fala. `google/gemini-4-neon` · [Catálogo de modelos](https://openrouter.ai/models) |
| Ollama | Utiliza um modelo de visão local instalado. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Utiliza o modelo de visão carregado no aplicação Studio neste computador. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimental microfone local e fluxo de tela. Respostas em texto sem um segundo modelo ou chave API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — O Opensky mantém o Codex pronto entre os pedidos. Com modelos suportados como o GPT-6.3 Astra, as configurações mais rápidas reduzem a pausa que termina um comando de 360 para 260 ms e podem usar mais da sua autorização. Para pausas mais longas dentro de frases, use as configurações padrão do Codex. Uma solicitação falhada não passa para a faturação pago da API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Comece a partilhar com o controlo do microfone. A parada termina em ambos os córregos. O modo de texto envia imagens sob demanda e as respostas aparecem na barra.
- **OpenAI Realtime** — Escolher ou inserir um modelo de identificação. O modelo guardado tem prioridade sobre a variável do ambiente. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Em **Settings → Connection**, cola a chave de API e escolhe um modelo que aceite imagens e chamadas de ferramentas. Para fala, inicia o Whisper e seleciona **Refresh**. O áudio fica no computador. A Vercel e o fornecedor escolhido recebem a transcrição e as capturas de ecrã quando o modelo é necessário. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Cola a chave de API em **Settings** ou define a variável de ambiente antes do arranque. As duas opções do OpenRouter usam a mesma chave. A mudança de fornecedor desativa a escuta automática. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Modelos locais

Descarregue os ficheiros do modelo primeiro. Os serviços locais funcionam separadamente do Opensky e podem funcionar sem a internet ou taxas de API após a configuração. O Opensky se conecta à máquina local e não muda para um fornecedor na nuvem se o servidor local falhar. [Guia de configuração local completa](../local.md)

- **Ollama** — Inicia o Ollama e desativa as funcionalidades na nuvem. Descarrega um modelo que aceite imagens, escolhe-o em **Settings → Connection → Ollama** e guarda. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — No Mac ou no Windows, carrega no MonstarX Studio um modelo que aceite imagens, como Qwen4 35B-A3B de 4 bits. Mantém a partilha na rede desativada. Quando mudares de modelo, seleciona **Refresh** no Opensky. No Studio 0.6.0, desativa **Memory Saver** para usar imagens. `127.0.0.1:8080`
- **Whisper** — Os comandos abaixo compilam o whisper.cpp e descarregam o modelo multilingue `base` (148 MB). O modelo `small` ocupa 488 MB. É necessário Node.js 22.18 ou posterior, CMake, ferramentas C++, curl e tar. O servidor foi testado em Apple Silicon. As versões para Windows e Linux são experimentais. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Mantém o servidor em execução. Em **Settings → Connection**, escolhe Ollama, MonstarX Studio ou Vercel AI Gateway e seleciona **Refresh**. Confirma que aparece **Whisper ready**. Permite o acesso ao microfone e experimenta um comando de deslocamento. Quando a transcrição coincide com um comando integrado, o Opensky executa-o sem captura de ecrã nem modelo de imagem. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Executa estes comandos no repositório do Studio que clonaste. Os ficheiros do modelo ocupam cerca de 6,8 GB. Escolhe **MiniCPM Live** e seleciona **Start listening**. O servidor recebe um segundo de áudio e um JPEG de cada vez, mesmo em silêncio. A resposta é em texto. **Stop** encerra a sessão e liberta o modelo da memória em **Memory Saver**. Para o servidor no terminal com <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Latência e arquitetura

O Opensky lida diretamente com os comandos locais reconhecidos. Para outros pedidos, capta a tela quando a ligação escolhida precisa de uma imagem. O artigo de engenharia explica a decisão de captura de ecrã, por que vários modelos pareciam perder a mesma caixa de verificação e como os testes de áudio e vídeo ao vivo foram executados. [Dentro de Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Num ambiente de trabalho simulado, o fundo mudou de azul para vermelho a meio da gravação. O Gemini Live respondeu «vermelho» nas oito tentativas, quatro por modelo. Os valores são medianas de chamadas reais à API com voz sintética. A ligação é aberta uma vez por sessão. O segundo tempo vai do fim da fala ao primeiro pedido de ação, antes do clique ou da tecla.

| Modelo ao vivo | Ligação em segundos | Fim de fala para ação em segundos |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

A Google limita o vídeo do Gemini Live a um fotograma por segundo. Nos ensaios, o primeiro pedido de ação chegou depois do fim da fala. O Skydive mede o tempo entre o aparecimento de informação nova e o clique, por isso os resultados não são diretamente comparáveis. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite de vídeo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Método de ensaio e dados](../latency.md)

Com o Whisper já carregado num M3 Max com 48 GB de memória, o deslocamento demorou 369 ms do fim da fala ao pedido de ação e 309 ms na repetição. Não foi necessária uma captura de ecrã. Em 20 ensaios de `label` com a barra aberta em Apple Silicon, a mediana até à atualização da sobreposição foi 7,7 ms e o percentil 95 foi 10,1 ms, antes da atualização do ecrã.

Os testes a seguir pediram aos modelos de visão que apontassem para sete controles. O tempo começa com a imagem na memória e termina depois que Opensky verifica a marca proposta. A contagem inclui as tentativas que falharam o alvo.

| Modelo de visão | Mediana em segundos | Marcas dentro do alvo |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Noutro teste, o MiniCPM Live identificou a nova cor nas seis tentativas com o modelo já carregado. A mediana até à resposta em texto foi de 1,31 s. Numa sessão separada, **Memory Saver** reduziu o pico de memória medido no servidor de 11,47 para 9,89 GiB. [Tempos e pontuação dos modelos locais](../latency.md#local-models) · [Resultados brutos](../benchmarks/)

## Custos

O Opensky é gratuito. Os comandos integrados e os modelos locais não têm custos de API. O ChatGPT usa a quota do Codex. As estimativas em dólares dos EUA consideram 30 comandos de voz de seis segundos por hora, uma ação e um pedido de seguimento por comando e uma nova sessão a cada três comandos.

| Ligação | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minutos de partilha por hora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minutos de partilha por hora | $3.08 | $15.39 | $24.63 |

As duas linhas do Gemini Live consideram os mesmos 30 comandos. O custo varia com o tempo durante o qual deixas o microfone e o ecrã em partilha entre comandos. [Preços e hipóteses](../costs.md)

## Resolução de problemas e privacidade

- Se a barra não se abrir, use o menu de bandeja para verificar o atalho do teclado. A Hyprland pode interceptar as atalhos predefinidos. Siga o guia Omarchy e teste o atalho de paragem antes de delegar ações de desktop. [Guia de Linux](../linux.md)
- Se os cliques, a digitação ou a captura falharem, verifique as permissões no macOS e nas ferramentas de desktop necessárias no Linux. Teste em relação a um documento em branco e verifique o alinhamento do ponteiro se estiver a utilizar uma escala de exibição. No Linux, o Opensky pode notar o movimento do ponteiro durante uma tarefa, mas não pode detectar de forma confiável quando começas a escrever.
- Se a lista de modelos estiver vazia, inicia o servidor local e seleciona **Refresh**. Se vires **Text only**, verifica o Whisper e a permissão do microfone. Para o MiniCPM, liberta a memória ocupada por outros modelos grandes e aguarda o primeiro carregamento.
- Os fornecedores de nuvem podem receber capturas de ecrã, áudio ou transcrições, dependendo da ligação. Os serviços locais utilizam endereços loopback. Outros softwares no computador poderiam simular um servidor local, e um processo MiniCPM parado pode deixar ficheiros de mídia temporários para trás. [Segurança e privacidade](../../SECURITY.md)

<a name="build-from-source"></a>

## Compilação do código-fonte

Use Node.js 24 e npm. No Linux, instale as ferramentas de desktop primeiro. [Guia de Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comando | Propósito |
| --- | --- |
| `npm run check` | Verifique a formatação e execute os testes offline. |
| `npm run smoke` | Lançar um teste gráfico isolado com dados de tela sintéticos e sem chamadas de modelo. |
| `npm run test:gemini` | Medir uma solicitação Gemini Live com um desktop simulado. Podem ser aplicadas taxas de API. [Instruções de ensaio](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Teste um modelo local contra capturas de ecrã de amostras. [Indicadores de referência locais](../latency.md#local-models) |
| `npm run pack` | Construir e inspecionar um aplicativo desempacotado para o sistema operativo atual. |
| `npm run dist` | Construa instaladores e ficheiros para o sistema-alvo. |

Ao relatar um erro, inclua o seu sistema operativo, a entrada que tentou e o que aconteceu. O guia de contribuição explica os drivers de desktop, o reconhecimento de comandos, as sessões de modelo e as verificações de liberação. [Relatar um problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guia de contribuição](../../CONTRIBUTING.md)

## Licença

A licença MIT permite usar, modificar e criar versões derivadas do Opensky. Não precisas de conta Opensky nem de servidor privado. Os serviços e modelos de terceiros têm termos próprios. [MIT](../../LICENSE) · [Créditos de referência](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
