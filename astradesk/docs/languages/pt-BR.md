[← Idiomas](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · português (Brasil)

Controle o computador por voz ou texto. O Opensky é uma alternativa experimental de código aberto inspirada no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Peça ao Opensky para indicar o botão de silenciar o microfone em uma videochamada ou baixar a imagem com os anéis. Ele abre aplicativos, clica, digita e trabalha em várias janelas no macOS, Windows e Linux. O projeto começou como um experimento para descobrir se APIs públicas poderiam chegar perto da velocidade da demonstração do Skydive. O aplicativo, os testes e os pacotes foram feitos com GPT-6.3 Astra no Codex. Você escolhe o modelo que vai processar os seus pedidos. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Download e instalação

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Compilação a partir do código-fonte](#build-from-source)

| Plataforma | Descarregar | Instalação |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | No Mac, arraste o Opensky do DMG para **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | No Windows, execute `Setup.exe`. Para o ZIP portátil, extrair toda a pasta e iniciar `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — No Linux, instale as ferramentas, extraia o arquivo e execute `./opensky`. [Guia de Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Verifique as atualizações em **Settings → Preferences → Check for Updates** ou na bandeja do sistema. Você pode ativar uma verificação diária no GitHub. A instalação pelo aplicativo funciona no macOS e com o AppImage no Linux. Atualize o `tar.gz` manualmente.

Os arquivos para macOS e Windows têm assinatura digital. A Apple reconheceu o app para Mac e a imagem de disco por meio do serviço de notarização. No Linux, instale a ferramenta X11 abaixo ou siga o guia Omarchy para o suporte experimental Hyprland com uma tela ativa. Outros desktops do Wayland não têm suporte. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstração

[![Opensky compras por voz no Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

Na demonstração, o Opensky encontra uma Instax Mini 13 rosa na JB Hi-Fi, abre uma avaliação e adiciona a câmera ao carrinho quando solicitado. A gravação foi feita no Linux com ChatGPT e GPT-6.3 Astra no modo Fast. A execução levou 73 segundos. No vídeo de 33 segundos, as pausas foram cortadas e uma narração sintética e música foram acrescentadas. [Assistir com legendas](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Segunda demonstração · 3:40 · 2048 → LibreOffice → Excalidraw → papel de parede](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Segunda demonstração · 3:40 · 2048 → LibreOffice → Excalidraw → papel de parede](https://anilkumara9.github.io/astradesk/#stargazing)

## Primeira execução

Sem conta, selecione **Skip for now**, digite `label Olá` e pressione <kbd>Enter</kbd>. A saudação aparecerá.

1. **Connection** — Escolha o provedor e o modelo durante a configuração ou em **Settings**. O Opensky pode detectar uma configuração existente ou uma sessão do ChatGPT via Codex. Sem configuração, oferece primeiro o Gemini 4 Live. Para falar, procure **Voice** ou **Live audio + video**.
2. **Continue → Check all permissions** — No Mac, permita **Accessibility** e **Screen Recording** e abra novamente o Opensky se o sistema solicitar. Para voz, ative **Microphone**. No Windows, o app não controla janelas com privilégios elevados. No Linux, confere as ferramentas necessárias.
3. **Start listening** / **Use text only** — Escolha voz ou texto. Para um modelo de texto, salve com **Save changes**. O provedor e o modelo aparecem abaixo do campo de entrada e podem ser alterados em **Settings → Connection**.

No Mac, abra **Settings → Permissions → Microphone → Allow**. Se tiver negado o acesso, autorize o Opensky em **Privacy & Security → Microphone** nos ajustes do macOS. Encerre o aplicativo por completo e abra-o novamente.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Mostre a barra com o atalho ou pelo menu da bandeja do sistema. A barra sai da frente enquanto o Opensky trabalha. Se o atalho já estiver em uso, mude-o em **Preferences**.

> [!IMPORTANT]
> **Stop** — Encerre a sessão pela barra ou pelo menu da bandeja do sistema. Gemini Live e MiniCPM Live compartilham o áudio do microfone e a tela principal mesmo durante o silêncio. O MiniCPM processa esse fluxo no computador. **Listen automatically on launch** — Com essa opção ativa, o compartilhamento começa assim que você abre o Opensky. Feche janelas privadas e acompanhe as ações. [Privacidade e fluxos de dados](../../SECURITY.md)

<kbd>Esc</kbd> — Durante uma tarefa, pressione uma vez para parar e novamente em até um segundo para ocultar a barra. No Omarchy, use os atalhos e as regras para a janela flutuante do guia. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Idioma e comandos locais

**Settings → Connection → Language** — Escolha a sua língua para comandos de voz curtos e respostas, ou use detecção automática para trocar de idioma. **Automatic** · [Compilação a partir do código-fonte](#build-from-source) · [Selector de línguas](../screenshots/languages.png)

Digite estes exemplos na barra para executá-los sem usar um modelo. `Role para baixo` · `Role para cima` · `Abra a calculadora` · `Abra o navegador`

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
| `screenshot` · `record 3` | Substitua o clipboard com uma captura de tela, ou salve um WebM silencioso na pasta Filmes ou Vídeos. A gravação suporta 1 a 15 segundos. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Os pedidos mais longos dependem do modelo. Para a fala offline use Whisper multilingue quando ele suporta a linguagem. O Whisper pode ouvir mal a fala e um comando reconhecido pode agir imediatamente, por isso fique no teclado. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Digite um pedido</td><td>Pergunte alto .</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Escolha uma conexão e modelo</td><td>Verifique as permissões do desktop e do microfone</td></tr>
</table>

Estas capturas de tela mostram dados de exemplo no macOS. As verificações de permissão variam de acordo com o sistema operacional. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Escolha da conexão

**Settings → Connection** — O Gemini Live é útil quando a tela muda enquanto você fala. Se o Codex já estiver inscrito no ChatGPT, um modelo de voz pode utilizar a dotação do plano sem créditos de API separados. Escolha uma opção local depois de baixar o modelo para trabalhar offline.

| Conexão | Como funciona e o que você precisa |
| --- | --- |
| ChatGPT · Codex | Envia um breve clipe de voz e captura de tela após uma pausa. Inscreva-se com o ChatGPT e escolha um modelo com capacidade de voz para a fala. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Transmite atualizações de áudio e tela usando o modelo padrão abaixo. `gemini-4-live` · [Google Gemini API chave](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Transmite atualizações de áudio e tela através do OpenRouter. A chave precisa de acesso em tempo real, atualmente em alpha. `google/gemini-3.8-live` · [Técnica de API do OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Transmite áudio e envia uma captura de tela quando o discurso começa, além de uma imagem fresca no final se a tela mudar. Use uma chave OpenAI API com acesso em tempo real. Isto é facturado separadamente do ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Envia texto e uma captura de tela quando necessário. Para comandos de voz, use o Whisper local. O modelo padrão tem uma tarifa mais alta. `google/gemini-4-neon-fast` · [Chave de API do gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Envia uma solicitação de texto ou um clip de voz com uma captura de tela. Escolha um modelo que suporta imagens e chamadas de ferramentas, e verifique se há apoio à voz antes de usar fala. `google/gemini-4-neon` · [Catálogo de modelos](https://openrouter.ai/models) |
| Ollama | Utiliza um modelo de visão local instalado. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Utiliza o modelo de visão carregado no aplicativo Studio neste computador. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimental microfone local e fluxo de tela. Respostas em texto sem um segundo modelo ou chave API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — O Opensky mantém o Codex pronto entre os pedidos. Com modelos suportados como o GPT-6.3 Astra, as configurações mais rápidas reduzem a pausa que termina um comando de 360 para 260 ms e podem usar mais da sua autorização. Para pausas mais longas dentro de frases, use as configurações padrão do Codex. Uma solicitação falhada não passa para a faturamento pago da API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Comece a partilhar com o controlo do microfone. A parada termina em ambos os córregos. O modo de texto envia imagens sob demanda e as respostas aparecem na barra.
- **OpenAI Realtime** — Escolher ou inserir um modelo de identificação. O modelo guardado tem prioridade sobre a variável do ambiente. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Em **Settings → Connection**, cole a chave de API e escolha um modelo com entrada de imagens e chamadas de ferramentas. Para falar, inicie o Whisper e clique em **Refresh**. O áudio fica no computador. Quando o modelo é necessário, a Vercel e o provedor escolhido recebem a transcrição e as capturas de tela. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Cole a chave de API em **Settings** ou defina a variável de ambiente antes de iniciar. As duas opções do OpenRouter usam a mesma chave. Trocar de provedor desativa a escuta automática. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Modelos locais

Descarregue os arquivos do modelo primeiro. Os serviços locais funcionam separadamente do Opensky e podem funcionar sem a internet ou taxas de API após a configuração. O Opensky se conecta à máquina local e não muda para um provedor de nuvem se o servidor local falhar. [Guia de configuração local completa](../local.md)

- **Ollama** — Inicie o Ollama e desative os recursos de nuvem. Baixe um modelo que aceite imagens, escolha-o em **Settings → Connection → Ollama** e salve. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — No Mac ou no Windows, carregue no MonstarX Studio um modelo que aceite imagens, como o Qwen4 35B-A3B de 4 bits. Mantenha o compartilhamento pela rede desativado. Ao trocar de modelo, clique em **Refresh** no Opensky. No Studio 0.6.0, desative **Memory Saver** para usar imagens. `127.0.0.1:8080`
- **Whisper** — Os comandos abaixo compilam o whisper.cpp e baixam o modelo multilíngue `base` (148 MB). O modelo `small` ocupa 488 MB. Você precisa de Node.js 22.18 ou posterior, CMake, ferramentas C++, curl e tar. O servidor foi testado em Apple Silicon. As versões para Windows e Linux são experimentais. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Mantenha o servidor em execução. Em **Settings → Connection**, selecione Ollama, MonstarX Studio ou Vercel AI Gateway e clique em **Refresh**. Confirme que aparece **Whisper ready**. Permita o acesso ao microfone e teste um comando de rolagem. Quando a transcrição corresponde a um comando nativo, o Opensky dispensa a captura de tela e o modelo de imagem. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Execute os comandos abaixo no repositório do Studio que você clonou. Os arquivos do modelo ocupam cerca de 6,8 GB. Escolha **MiniCPM Live** e clique em **Start listening**. O servidor recebe um segundo de áudio e um JPEG por vez, inclusive durante o silêncio. A resposta é em texto. **Stop** encerra a sessão e libera o modelo da memória em **Memory Saver**. Pare o servidor no terminal com <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Latência e arquitetura

O Opensky lida diretamente com os comandos locais reconhecidos. Para outros pedidos, capta a tela quando a conexão escolhida precisa de uma imagem. O artigo de engenharia explica a decisão de captura de tela, por que vários modelos pareciam perder a mesma caixa de verificação e como os testes de áudio e vídeo ao vivo foram executados. [Dentro de Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Em uma área de trabalho simulada, o fundo mudou de azul para vermelho no meio da gravação. O Gemini Live respondeu “vermelho” nas oito tentativas, quatro por modelo. Os números são medianas de chamadas reais de API com voz sintética. A conexão é aberta uma vez por sessão. O segundo tempo vai do fim da fala à primeira solicitação de ação, antes do clique ou da tecla.

| Modelo ao vivo | Conexão em segundos | Fim de fala para ação em segundos |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

O Google limita o vídeo do Gemini Live a um quadro por segundo. Nos testes, a primeira solicitação de ação chegou após o fim da fala. O Skydive mede o tempo entre aparecer uma informação nova e o clique, então os resultados não são diretamente comparáveis. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite de vídeo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Método de ensaio e dados](../latency.md)

Com o Whisper já carregado em um M3 Max com 48 GB de memória, a rolagem levou 369 ms do fim da fala à solicitação de ação e 309 ms na repetição. Nenhuma captura de tela foi necessária. Em 20 testes de `label` no Apple Silicon com a barra aberta, a mediana foi de 7,7 ms e o percentil 95 de 10,1 ms até a atualização da sobreposição, antes da atualização da tela.

Os testes a seguir pediram aos modelos de visão que apontassem para sete controles. O tempo começa com a imagem na memória e termina depois que Opensky verifica a marca proposta. A contagem inclui as tentativas que erraram o alvo.

| Modelo de visão | Mediana em segundos | Marcas dentro do alvo |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Em outro teste, o MiniCPM Live identificou a nova cor nas seis tentativas com o modelo já carregado. A mediana até a resposta em texto foi de 1,31 s. Em uma sessão separada, **Memory Saver** reduziu o pico de memória medido no servidor de 11,47 para 9,89 GiB. [Tempos e pontuação dos modelos locais](../latency.md#local-models) · [Resultados brutos](../benchmarks/)

## Custos

O Opensky é gratuito. Os comandos nativos e modelos locais não têm taxas de API. O ChatGPT usa sua cota do Codex. As estimativas em dólares americanos consideram 30 comandos de voz de seis segundos por hora, uma ação e um retorno por comando, e uma nova sessão a cada três comandos.

| Conexão | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minutos de partilha por hora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minutos de partilha por hora | $3.08 | $15.39 | $24.63 |

As duas linhas do Gemini Live consideram os mesmos 30 comandos. O custo muda conforme o tempo de compartilhamento do microfone e da tela entre os comandos. [Preços e premissas](../costs.md)

## Solução de problemas e privacidade

- Se a barra não se abrir, use o menu de bandeja para verificar o atalho do teclado. A Hyprland pode interceptar as chaves padrão. Siga o guia Omarchy e teste o atalho de parada antes de delegar ações de desktop. [Guia de Linux](../linux.md)
- Se os cliques, a digitação ou a captura falharem, verifique as permissões no macOS e nas ferramentas de desktop necessárias no Linux. Teste em relação a um documento em branco e verifique o alinhamento do ponteiro se estiver a utilizar uma escala de exibição. No Linux, o Opensky pode notar o movimento do ponteiro durante uma tarefa, mas não pode detectar de forma confiável quando você começa a digitar.
- Se a lista de modelos estiver vazia, inicie o servidor local e clique em **Refresh**. Se aparecer **Text only**, verifique o Whisper e a permissão do microfone. Para o MiniCPM, libere a memória ocupada por outros modelos grandes e espere o primeiro carregamento.
- Os provedores de nuvem podem receber capturas de tela, áudio ou transcrições, dependendo da conexão. Os serviços locais utilizam endereços loopback. Outros softwares no computador poderiam simular um servidor local, e um processo MiniCPM parado pode deixar arquivos de mídia temporários para trás. [Segurança e privacidade](../../SECURITY.md)

<a name="build-from-source"></a>

## Compilação a partir do código-fonte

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
| `npm run test:local -- ollama` | Teste um modelo local contra capturas de tela de amostras. [Indicadores de referência locais](../latency.md#local-models) |
| `npm run pack` | Construir e inspecionar um aplicativo desempacotado para o sistema operacional atual. |
| `npm run dist` | Construa instaladores e arquivos para o sistema-alvo. |

Ao relatar um erro, inclua o seu sistema operacional, a entrada que tentou e o que aconteceu. O guia de contribuição explica os drivers de desktop, o reconhecimento de comandos, as sessões de modelo e as verificações de liberação. [Relatar um problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guia de contribuição](../../CONTRIBUTING.md)

## Licença

A licença MIT permite usar, modificar e criar versões derivadas do Opensky. Você não precisa de uma conta Opensky nem de um servidor privado. Serviços e modelos de terceiros têm termos próprios. [MIT](../../LICENSE) · [Créditos de referência](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
