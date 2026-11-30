# Smanjuje grbove u hrs.json na 96 px (WebP), da datoteka ostane mala za mobitel.
# Pokreće GitHub Actions nakon preuzimanja s HRS-a. Ručno: python3 scripts/crests.py hrs.json
import base64, io, json, sys
from PIL import Image

path = sys.argv[1] if len(sys.argv) > 1 else "hrs.json"
d = json.load(open(path, encoding="utf-8"))
changed = False
for k, v in list(d.get("grbovi", {}).items()):
    if not v.startswith("data:image/png;base64,"):
        continue
    try:
        im = Image.open(io.BytesIO(base64.b64decode(v.split(",", 1)[1]))).convert("RGBA")
    except Exception:
        del d["grbovi"][k]; changed = True; continue
    im.thumbnail((96, 96), Image.LANCZOS)
    c = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); c.paste(im, ((96 - im.width) // 2, (96 - im.height) // 2), im)
    b = io.BytesIO(); c.save(b, "WEBP", quality=85)
    d["grbovi"][k] = "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()
    changed = True
if changed:
    with open(path, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
print("grbovi:", len(d.get("grbovi", {})), "| promijenjeno" if changed else "| bez promjena")
