"""Builds responsive WebP files from the supplied photos. Shoes are never edited: only padded, cropped (editorial) or resized."""
import sys, json, pathlib
from PIL import Image, ImageOps
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
# optional second batch: <new> holds the new-arrival photos (<id>.jpg), <cut> the colour cut-outs from variants.py
new, cut = (pathlib.Path(a) for a in sys.argv[3:5]) if len(sys.argv) > 4 else (None, None)
Z1, Z2 = src/'z1', src/'z2'
products = {
 'court': (Z2/"THE COURT Men's Sneakers 1.jfif", Z2/"THE COURT Men's Sneakers 2.jfif"),
 'noire': (Z2/"Women's Heels 1.jfif", Z2/"Women's Heels 2.jfif"),
 'milano': (Z1/"Men's Loafers 1.jfif", Z1/"Men's Loafers 2.jfif"),
 'sol': (Z2/"Women's Sandals 1.jfif", None),
 'ease': (Z1/"Premium Slides 1.jfif", None),
 'onyx': (Z1/"Black leather loafers 1.jfif", None),
 'regent': (Z1/"Brown formal Oxford shoes 1.jfif", None),
 'mason': (Z1/"Chelsea boots 1.jfif", None),
 'claret': (Z2/"Women's burgundy heels 1.jfif", None),
}
editorial = {
 'hero': Z1/'Homepage hero.jpeg', 'duo': Z1/'shoes brand.jpeg', 'arrivals': Z1/'new arrivals.jpeg',
 'men': Z1/'mens collection banner.jpeg', 'women': Z2/'women collection banner.jpeg',
 'craft': Z1/'Craftsmanship.jpeg', 'story': Z1/'brand story.jpeg', 'finale': Z1/'Newsletter  Final CTA background.jpeg',
}
manifest = {}
def save(name, im, widths):
    ws = sorted({min(w, im.width) for w in widths})
    for w in ws:
        im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(out/f'{name}-{w}.webp', quality=86, method=6)
    manifest[name] = {'w': ws[-1], 'h': round(im.height*ws[-1]/im.width), 'widths': ws}
def load(p): return ImageOps.exif_transpose(Image.open(p)).convert('RGB')
def pad45(im):
    """Extends the studio backdrop to 4:5 by stretching the photo's outermost pixel rows/columns; the photo itself is untouched."""
    w, h = im.size
    tw, th = (w, round(w*1.25)) if h/w < 1.25 else (round(h*.8), h)
    c = Image.new('RGB', (tw, th)); x, y = (tw-w)//2, (th-h)//2
    if y:
        c.paste(im.crop((0, 0, w, 1)).resize((w, y)), (0, 0)); c.paste(im.crop((0, h-1, w, h)).resize((w, th-h-y)), (0, y+h))
    if x:
        c.paste(im.crop((0, 0, 1, h)).resize((x, h)), (0, 0)); c.paste(im.crop((w-1, 0, w, h)).resize((tw-w-x, h)), (x+w, 0))
    c.paste(im, (x, y)); return c
for k, (a, b) in products.items():
    save(k, pad45(load(a)), [480, 800, 1200])
    if b: save(f'{k}-worn', load(b), [480, 800, 1200])
for k, p in editorial.items():
    save(k, load(p), [640, 960, 1344])
# new arrivals: square photos cropped to 4:5 around the shoes (centre x in source pixels)
CENTRES = {'aura': 560, 'rider': 565, 'sienna': 542, 'terra': 522, 'bridle': 519, 'duke': 526, 'riva': 520, 'amara': 517, 'vera': 512}
if new:
    for k, cx in CENTRES.items():
        im = load(new/f'{k}.jpg'); w = round(im.height*.8); x = min(max(0, cx-w//2), im.width-w)
        save(k, im.crop((x, 0, x+w, im.height)), [480, 819])
    for p in sorted(cut.glob('*.png')):
        save(p.stem, load(p), [480, 800, 960])
(out.parent.parent/'src/data').mkdir(parents=True, exist_ok=True)
(out.parent.parent/'src/data/images.json').write_text(json.dumps(manifest))
