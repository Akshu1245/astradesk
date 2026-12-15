# What does an hour of AstraDesk cost?

**AstraDesk is free.** If you use an API key, your provider charges for usage. I priced out an hour with 30 short voice commands.

With Gemini Live, the same 30 commands came to **$0.63 for 10 minutes of sharing** or **$3.08 with sharing active for the whole hour**. While you’re thinking about what to ask next, Gemini Live still receives audio and changes on your screen.

I used [published rates](#published-rates) checked on December 15, 2026. All figures are estimates in USD. Your provider’s usage dashboard will show what you actually spent.

## How often do you use voice commands?

| Activity | Spoken requests per hour | Speech per request | Model responses per request | Requests before stopping voice |
| --- | ---: | ---: | ---: | ---: |
| Light · occasional questions | 10 | 4 seconds | 1 | 1 |
| Regular · one action and a check | 30 | 6 seconds | 2 | 3 |
| Heavy · several desktop steps | 60 | 8 seconds | 3 | 5 |

## Estimated usage charges

| Activity | Connection | 1 hour | 5 hours | 8 hours |
| --- | --- | ---: | ---: | ---: |
| Light | OpenAI Realtime | $0.19 | $0.95 | $1.52 |
| Light | OpenAI Realtime mini | $0.03 | $0.15 | $0.25 |
| Light | OpenRouter · Gemini 4 Neon | $0.08 | $0.42 | $0.67 |
| Light | Vercel AI Gateway · Gemini 4 Neon Fast | $0.14 | $0.71 | $1.13 |
| Light | Gemini Live · 20 s per request | $0.06 | $0.29 | $0.47 |
| Regular | OpenAI Realtime | $1.33 | $6.63 | $10.61 |
| Regular | OpenAI Realtime mini | $0.22 | $1.10 | $1.76 |
| Regular | OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Regular | Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| Regular | Gemini Live · 20 s per request | $0.63 | $3.15 | $5.04 |
| Heavy | OpenAI Realtime | $5.94 | $29.68 | $47.50 |
| Heavy | OpenAI Realtime mini | $1.00 | $5.01 | $8.01 |
| Heavy | OpenRouter · Gemini 4 Neon | $1.80 | $9.01 | $14.41 |
| Heavy | Vercel AI Gateway · Gemini 4 Neon Fast | $2.95 | $14.77 | $23.64 |
| Heavy | Gemini Live · 20 s per request | $2.90 | $14.49 | $23.18 |
| Regular | Gemini Live · 60 min per hour | $3.08 | $15.39 | $24.63 |

I calculated each total before rounding. The five- and eight-hour columns repeat the same pattern of short sessions. Keeping one conversation open for hours can cost more as the model processes the growing history.

## Can I use it without an API key?

- **Built-in commands** like `open calculator` and `screenshot` run on your computer for free.
- **[Ollama, MonstarX Studio and MiniCPM Live](local.md)** run on your computer. There’s no per-request fee. You supply the hardware, electricity and model downloads.
- **ChatGPT via Codex** uses your [plan allowance](https://developers.openai.com/codex/pricing/). Within that allowance there’s no separate API bill. Fast and Ultrafast can use more of your allowance. I left subscriptions and extra credits out of the table because limits and model access vary by plan.

## What changes with Gemini Live?

For regular use I allowed 20 seconds of sharing per request, or 10 minutes in an hour. To estimate a full hour of sharing, I kept the same 30 requests and stretched each group of three to six minutes. Both examples assume ten separate sessions.

The calculator uses the same published rates for [Gemini 4 Live on Google AI Studio](https://aistudio.google.com/docs/models/gemini-4-live#pricing) and [Gemini 3.8 Live on OpenRouter](https://openrouter.ai/google/gemini-3.8-live). The two services can count image tokens and handle history differently. I used paid rates even where a free quota is available.

- **Mic and screen.** The estimate counts 25 audio tokens per second for the entire session and one new frame every two seconds at 258 tokens per frame. AstraDesk skips identical frames. Video and scrolling can push uploads closer to one frame per second. Each batch of actions adds a fresh image.
- **Replies.** Gemini Live generates audio even though AstraDesk shows you the transcript. I allowed two seconds of generated speech per command and 100 text tokens per response for tool arguments, reasoning and transcripts.
- **History.** The calculator assumes the provider [processes the session history again](https://docs.cloud.google.com/gemini/platform/models/live-api/best-practices) for each response. That includes instructions, earlier frames, audio and the results of desktop actions.

Press **Stop** when you step away. OpenAI Realtime also streams your microphone while it’s listening. ChatGPT and standard OpenRouter chat send voice clips after a pause. Background speech can trigger requests.

## Published rates

Prices are in USD per **one million tokens**. Gemini Live also charges $12 per million audio output tokens. The other examples use text and tool output only.

| Model | Text input | Image input | Audio input | Text output |
| --- | ---: | ---: | ---: | ---: |
| [OpenAI GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) | $4.00 | $5.00 | $32.00 | $24.00 |
| [OpenAI GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) | $0.60 | $0.80 | $10.00 | $2.40 |
| [Gemini 4 Live](https://aistudio.google.com/docs/models/gemini-4-live#pricing) and [Gemini 3.8 Live via OpenRouter](https://openrouter.ai/google/gemini-3.8-live) | $0.75 | $1.00 | $3.00 | $4.50 |
| [Gemini 4 Neon Fast via Vercel AI Gateway](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast) | $5.40 | $5.40 | Local | $27.00 |
| [Google Gemini 4 Neon via OpenRouter](https://openrouter.ai/google/gemini-4-neon) | $3.00 | $3.00 | $3.00 | $15.00 |

For standard OpenRouter chat I used the [model catalog](https://openrouter.ai/api/v1/models) entry for `google/gemini-4-neon`, including its audio rate. The estimates exclude taxes, credit purchase fees, retries, optional services and external tool charges.

## How the calculator counts tokens

- **Instructions and output.** I allowed 1,000 text tokens for the system prompt and tool definitions, 20 per request, 80 for each tool result and 100 per response, including any billed reasoning.
- **Screenshots.** Each frame counts as 1,100 image tokens for OpenAI or 1,120 for Gemini 4 Neon. AstraDesk scales desktop images to at most 1,440 pixels on the long side. The exact count varies with the model, aspect ratio and image detail.
- **Voice clips.** The estimate counts detected speech with 0.6 seconds of padding per command. It uses [10 input tokens per second for Realtime](https://developers.openai.com/api/docs/guides/realtime-costs) and an estimated [32 for Gemini 4 Neon](https://ai.google.dev/gemini-api/docs/tokens). It assumes no accidental triggers.
- **OpenAI Realtime.** I allowed a screenshot when speech starts, another if the screen changes by the time you pause, and one per follow-up. The calculator counts earlier context on every response and assumes 75% of repeated input is cached. With no cache hits, regular use on the full-size model rises from **$1.33 to $2.55 per hour**.
- **Cache rates.** On Realtime, a million cached text or audio tokens cost $0.40 and a million cached image tokens cost $0.50. On mini, the rates are $0.06 for text, $0.30 for audio and $0.08 for images.
- **Vercel AI Gateway.** I used the Fast tier input and output rates from the [gateway catalog](https://ai-gateway.vercel.sh/v1/models) for `google/gemini-4-neon-fast`, with 1,100 tokens per screenshot and no cache discount. Whisper transcribes speech locally. This estimate assumes every command needs the model. Built-in commands like “scroll down” cost zero when recognized locally. Reasoning tokens and longer answers can increase the total.
- **OpenRouter chat.** With each tool result, AstraDesk resends the voice clip, the latest screenshot and up to four earlier exchanges. The calculator assumes no cache discount. The first regular request sends two frames and about 424 audio tokens across two responses.

## Estimate your own bill

Try a typical 15 minutes with a dedicated key, including the pauses you’d normally take. Press **Stop**, check [OpenAI usage](https://platform.openai.com/usage) or [OpenRouter activity](https://openrouter.ai/activity), then multiply the charge by four for an hour at that pace.

To reproduce the table offline, run `npm run costs` with Node.js. You can change prices, command counts, speech duration, response counts and session lengths in the [calculator](../scripts/costs.js).
