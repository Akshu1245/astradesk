import json, time, uuid, pathlib
BASE=pathlib.Path(__file__).parent
def load_providers(): return json.loads((BASE/"providers.json").read_text())
def resolve(model):
    p=load_providers(); key=(model or "claude").lower().strip()
    aliases={"meta":"meta-ai","xai":"grok","spacex":"grok","duet":"claude-duet","hunyuan":"tencent-hunyuan","mimo":"xiaomi-mimo","doubao":"bytedance-doubao"}
    key=aliases.get(key,key)
    if key not in p: raise ValueError(f"unknown provider {model}; known: {sorted(p)}")
    return key,p[key]
def flatten(messages):
    parts=[]
    for m in messages or []:
        c=m.get("content","")
        if isinstance(c,list): c="\n".join(x.get("text","") for x in c if isinstance(x,dict))
        if c: parts.append(c)
    return "\n\n".join(parts).strip()
def openai_response(model,text,created=None):
    return {"id":"chatcmpl-"+uuid.uuid4().hex[:24],"object":"chat.completion","created":created or int(time.time()),"model":model,
    "choices":[{"index":0,"message":{"role":"assistant","content":text},"finish_reason":"stop"}],
    "usage":{"prompt_tokens":0,"completion_tokens":0,"total_tokens":0}}
