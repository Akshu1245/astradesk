#!/usr/bin/env python3
"""Browser relay server. OpenAI format, port 8790. No API keys.
POST /v1/chat/completions {"model":"claude","messages":[...]} -> queue job, wait worker result.
Worker (worker.ps1 on laptop) drives logged-in browser via UIA, writes result file.
GET /health  GET /v1/models"""
import json, time, uuid, pathlib, os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from relay_core import load_providers, resolve, flatten, openai_response
BASE=pathlib.Path(__file__).parent
QUEUE=BASE/"queue"; QUEUE.mkdir(exist_ok=True)
TIMEOUT=int(os.environ.get("RELAY_TIMEOUT","180"))
class H(BaseHTTPRequestHandler):
    def _send(self,code,obj):
        b=json.dumps(obj).encode(); self.send_response(code)
        self.send_header("Content-Type","application/json"); self.send_header("Content-Length",str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if self.path in ("/health","/"): self._send(200,{"ok":True,"providers":sorted(load_providers()),"port":8790})
        elif self.path=="/v1/models": self._send(200,{"object":"list","data":[{"id":k,"object":"model"} for k in sorted(load_providers())]})
        else: self._send(404,{"error":{"message":"not found"}})
    def do_POST(self):
        if self.path!="/v1/chat/completions": return self._send(404,{"error":{"message":"not found"}})
        try:
            body=json.loads(self.rfile.read(int(self.headers.get("Content-Length",0))) or b"{}")
            key,cfg=resolve(body.get("model","claude")); prompt=flatten(body.get("messages"))
            if not prompt: raise ValueError("empty messages")
        except Exception as e: return self._send(400,{"error":{"message":str(e)}})
        job=uuid.uuid4().hex; t0=time.time()
        (QUEUE/f"{job}.job.json").write_text(json.dumps({"id":job,"provider":key,"url":cfg["url"],"box":cfg["box"],"browser":cfg.get("browser","brave"),"prompt":prompt,"created":t0}))
        result=QUEUE/f"{job}.result.json"
        while time.time()-t0<TIMEOUT:
            if result.exists():
                r=json.loads(result.read_text())
                if r.get("ok"): return self._send(200,openai_response(key,r.get("text","")))
                return self._send(502,{"error":{"message":r.get("error","worker failed")}})
            time.sleep(0.25)
        self._send(504,{"error":{"message":f"timeout {TIMEOUT}s waiting worker; is worker.ps1 running and {key} logged in?"}})
    def log_message(self,*a): pass
if __name__=="__main__":
    print("browser-relay http://127.0.0.1:8790  providers:",",".join(sorted(load_providers())))
    ThreadingHTTPServer(("127.0.0.1",8790),H).serve_forever()
