"""Composite the floating proof shot: the app window captured on its
own, with the RGBA bar capture pasted over it at the bar's real screen
position — exactly what a compositor shows. Both halves are real
captures from scripts/attach-bot-shots.js."""
import json
from PIL import Image

out = "/home/hatch/workspace/opensky-re/verification/screenshots"
app_im = Image.open(f"{out}/attach-bot-app-only.png").convert("RGBA")
bar_im = Image.open(f"{out}/attach-bot-floating-bar.png").convert("RGBA")
bounds = json.load(open(f"{out}/attach-bot-floating-bounds.json"))
bar = bounds["bar"]
print("app size", app_im.size, "bar bounds", bar)
# bar.getBounds() is in screen coords; the app window fills the screen.
composed = app_im.copy()
composed.alpha_composite(bar_im, (bar["x"], bar["y"]))
composed.convert("RGB").save(f"{out}/attach-bot-floating.png")
print("saved attach-bot-floating.png", composed.size)
