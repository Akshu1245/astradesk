// Model-based safety check, with a rule-based fallback when no provider
// is available. Pure: the HTTP call is injected, so this is testable
// without a key or network. Returns { safe, reason, source } or null when
// the model cannot be reached / its verdict is malformed — the caller
// must then fall back to the rule-based guard, never fail open or closed
// on a provider error.
async function classifyWithModel(
  steps,
  { endpoint, key, model, request = fetch } = {},
) {
  if (!endpoint || !model || typeof request !== "function") return null;
  const body = {
    model,
    messages: [
      {
        role: "system",
        content:
          'You are a safety classifier for desktop automation. Reply with ONLY JSON: {"safe": true} or {"safe": false, "reason": "<one short sentence>"}. Mark unsafe: typing credentials or secrets, destructive shell commands, opening a terminal to run commands, sending/purchasing/deleting/publishing/committing without the user having just asked for it. Everything else is safe.',
      },
      {
        role: "user",
        content: JSON.stringify(
          (steps || []).map((s) => ({
            action: s.action,
            text: s.text || "",
            x: s.x,
            y: s.y,
          })),
        ),
      },
    ],
    temperature: 0,
    max_tokens: 120,
  };
  let res;
  try {
    res = await request(endpoint, {
      method: "POST",
      headers: {
        ...(key ? { Authorization: "Bearer " + key } : {}),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return null;
  }
  if (!res || !res.ok) return null;
  let data;
  try {
    data = await res.json();
  } catch {
    return null;
  }
  const text = data?.choices?.[0]?.message?.content || "";
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  let verdict;
  try {
    verdict = JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
  if (typeof verdict.safe !== "boolean") return null;
  return {
    safe: verdict.safe,
    reason: verdict.safe
      ? ""
      : String(verdict.reason || "Model safety check flagged this action"),
    source: "model",
  };
}
module.exports = { classifyWithModel };
