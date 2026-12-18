# Browser Relay (complete, laptop test pending)
Generic logged-in browser relay. No API keys. No CLI relay.
Providers: Claude, Claude Duet, ChatGPT, Gemini, Kimi, DeepSeek, Muse, Manus, MiniMax, Grok/xAI, Perplexity, Copilot, Meta AI, Mistral, Qwen, GLM, Tencent Hunyuan, Xiaomi MiMo, ByteDance Doubao, Cohere, AI21, Sarvam, Krutrim, Ollama, LM Studio. Add one = one row in providers.json.
## Run on laptop
1. `python server.py`  (127.0.0.1:8790, OpenAI format)
2. `powershell -ExecutionPolicy Bypass -File worker.ps1`
3. Login once per provider in Brave. Relay reuses that session.
4. Test: `.\relay.ps1 -Provider claude -Prompt "Reply OK"` or POST /v1/chat/completions {"model":"claude","messages":[{"role":"user","content":"hi"}]}
GET /health, GET /v1/models.
## How
Server queues job -> worker opens provider tab -> UIA finds message box (Edit/Document, name match, focusable; never address/search bar) -> paste prompt, Enter -> poll UIA text diff until stable 3x -> result file -> OpenAI response.
## Limits plain
Reply extraction is UIA text-diff, heuristic per site; streaming/long replies may truncate. Login/CAPTCHA is manual. Site UI change can break box names, fix providers.json row. One job at a time (single typing owner).
## Tests
`python -m unittest test_relay -v` mock worker roundtrip. Real provider pass needs laptop run, not claimed here.
