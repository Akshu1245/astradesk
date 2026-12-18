import json, threading, time, unittest, urllib.request, pathlib
import relay_core
class T(unittest.TestCase):
 def test_providers(self):
  p=relay_core.load_providers()
  for k in "claude chatgpt gemini kimi deepseek muse manus minimax grok perplexity copilot meta-ai mistral qwen glm".split(): self.assertIn(k,p)
  self.assertGreaterEqual(len(p),20)
 def test_resolve_alias(self): self.assertEqual(relay_core.resolve("duet")[0],"claude-duet")
 def test_unknown(self):
  with self.assertRaises(ValueError): relay_core.resolve("nope-xyz")
 def test_flatten(self): self.assertEqual(relay_core.flatten([{"content":"hi"},{"content":[{"type":"text","text":"yo"}]}]),"hi\n\nyo")
 def test_openai_shape(self):
  r=relay_core.openai_response("claude","OK"); self.assertEqual(r["choices"][0]["message"]["content"],"OK")
 def test_server_roundtrip_mock_worker(self):
  import server
  from http.server import ThreadingHTTPServer
  srv=ThreadingHTTPServer(("127.0.0.1",0),server.H); port=srv.server_address[1]
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  def worker():
   for _ in range(100):
    jobs=list(server.QUEUE.glob("*.job.json"))
    if jobs:
     j=json.loads(jobs[0].read_text()); (server.QUEUE/f"{j['id']}.result.json").write_text(json.dumps({"ok":True,"text":"mock OK"})); jobs[0].unlink(); return
    time.sleep(0.1)
  threading.Thread(target=worker,daemon=True).start()
  req=urllib.request.Request(f"http://127.0.0.1:{port}/v1/chat/completions",data=json.dumps({"model":"claude","messages":[{"role":"user","content":"hi"}]}).encode(),headers={"Content-Type":"application/json"})
  r=json.loads(urllib.request.urlopen(req,timeout=10).read())
  self.assertEqual(r["choices"][0]["message"]["content"],"mock OK"); srv.shutdown()
if __name__=="__main__": unittest.main(verbosity=2)
