"""Cuts each colour out of the supplied colour line-up photos and places it on one studio backdrop.
Shoe pixels are not repainted: only separated from the background and resized.
Usage: python scripts/variants.py <folder with sheet-*.jpg> <out folder>   (needs rembg[cpu], scipy)"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from rembg import new_session, remove
from scipy import ndimage

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
COLOURS = ['offwhite', 'chocolate', 'taupe', 'black', 'brown']
# outlines (sheet pixels) that separate one colour from its neighbour
def from_sheet(pts, ox, oy): return [(x/2+ox, y/2+oy) for x, y in pts]
def bands(edges, ox, oy):
    """Regions between successive slanted dividers, given in 2x preview pixels."""
    full = [[(0, 0), (0, 900)]] + edges + [[(2400, 0), (2400, 900)]]
    return [from_sheet(l + r[::-1], ox, oy) for l, r in zip(full, full[1:])]
REGIONS = {
  'aura': [
    [(100,180),(276,180),(258,300),(251,420),(256,520),(270,598),(283,634),(304,664),(338,684),(376,712),(372,738),(330,748),(215,745),(100,720)],
    [(296,182),(448,182),(438,300),(434,420),(442,520),(460,590),(478,634),(516,656),(560,690),(558,714),(520,724),(450,718),(378,692),(360,668),(350,694),(306,680),(306,600),(318,520),(303,300)],
    [(482,176),(630,176),(623,300),(621,420),(626,500),(644,570),(664,622),(690,650),(742,668),(738,684),(690,694),(620,684),(576,668),(554,640),(540,664),(498,654),(498,590),(503,520),(484,300)],
    [(656,176),(800,176),(791,300),(787,420),(797,520),(817,580),(842,610),(877,625),(910,645),(906,664),(870,676),(800,672),(760,652),(745,636),(718,644),(662,626),(662,560),(672,520),(656,300)],
    [(822,178),(972,178),(956,300),(951,420),(960,500),(987,540),(1012,570),(1074,620),(1072,644),(1030,654),(960,652),(912,640),(894,610),(878,626),(836,618),(832,540),(838,500),(826,330)],
  ],
  'terra': bands([[(420,0),(455,380),(470,430),(510,490),(562,535),(590,620),(590,900)],
                  [(800,0),(878,300),(884,335),(920,400),(975,470),(1016,525),(1016,900)],
                  [(1205,0),(1245,210),(1264,290),(1350,372),(1412,440),(1424,520),(1424,900)],
                  [(1598,0),(1614,150),(1620,215),(1686,288),(1768,338),(1810,390),(1816,900)]], 30, 290),
  'bridle': bands([[(420,0),(440,250),(470,340),(476,392),(530,470),(562,540),(562,900)],
                   [(850,0),(868,240),(872,300),(920,372),(968,432),(990,490),(990,900)],
                   [(1232,0),(1262,200),(1262,250),(1292,300),(1352,352),(1412,400),(1432,460),(1432,900)],
                   [(1600,0),(1610,140),(1615,210),(1676,270),(1752,312),(1794,360),(1804,900)]], 45, 345),
  'lina': bands([[(430,0),(430,900)],[(850,0),(850,900)],[(1270,0),(1270,900)],[(1695,0),(1695,900)]], 45, 345),
}
session = new_session('isnet-general-use')
W, H = 960, 1200

def backdrop():
    top, bot = np.array([236, 230, 219]), np.array([246, 242, 234])
    t = np.linspace(0, 1, H)[:, None, None]
    return Image.fromarray(np.repeat((top*(1-t) + bot*t), W, axis=1).astype(np.uint8))

def vera_regions(im):
    mask = np.array(remove(im, session=session, only_mask=True))
    parts, _ = ndimage.label(mask > 128)
    big = sorted((o for o in ndimage.find_objects(parts) if (o[0].stop-o[0].start)*(o[1].stop-o[1].start) > 3000), key=lambda o: o[1].start)
    return [[(o[1].start-3, o[0].start-3), (o[1].stop+3, o[0].start-3), (o[1].stop+3, o[0].stop+3), (o[1].start-3, o[0].stop+3)] for o in big]

for name in ['aura', 'vera', 'terra', 'lina', 'bridle']:
    im = Image.open(src/f'sheet-{name}.jpg').convert('RGB')
    for colour, poly in zip(COLOURS, REGIONS.get(name) or vera_regions(im)):
        if (name, colour) == ('aura', 'brown'):  # heel is hidden behind the next boot in the source photo, so this colour is left out
            continue
        xs_, ys_ = [p[0] for p in poly], [p[1] for p in poly]
        box = (max(0, int(min(xs_))), max(0, int(min(ys_))), min(im.width, int(max(xs_))+1), min(im.height, int(max(ys_))+1))
        inside = Image.new('L', im.size, 0); ImageDraw.Draw(inside).polygon(poly, fill=255)
        if name == 'lina':  # narrower crop gives a cleaner edge against the step behind the slides
            box = (box[0], 355, box[2], 560)
        if name in ('aura', 'vera'):
            alpha = np.array(remove(im, session=session, only_mask=True)).astype(np.float32)/255
        else:
            alpha = np.zeros((im.height, im.width), np.float32)
            tile = im.crop(box); big = tile.resize((tile.width*4, tile.height*4), Image.LANCZOS)
            m = remove(big, session=session, only_mask=True).resize(tile.size, Image.LANCZOS)
            alpha[box[1]:box[3], box[0]:box[2]] = np.array(m).astype(np.float32)/255
        alpha = alpha * (np.array(inside)/255)
        region = ndimage.binary_opening(alpha > 0.5, iterations={'bridle': 5, 'aura': 3, 'terra': 3}.get(name, 1))
        parts, n = ndimage.label(region)
        sizes = ndimage.sum(region, parts, range(1, n+1))
        region = np.isin(parts, 1+np.flatnonzero(sizes > sizes.max()*(0.6 if name == 'vera' else 0.12)))
        a = np.where(ndimage.binary_dilation(region, iterations=1), alpha, 0)
        if (name, colour) == ('bridle', 'black'):  # removes a pale sliver of the neighbouring shoe
            gray = np.array(im.convert('L')); left = np.nonzero(a > 0.5)[1].min()
            a[:, :left+34][gray[:, :left+34] > 105] = 0
        rgba = im.copy(); rgba.putalpha(Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)))
        ys, xs = np.nonzero(region); cut = rgba.crop((xs.min()-2, ys.min()-2, xs.max()+3, ys.max()+3))
        k = min(W*0.82/cut.width, H*0.74/cut.height)
        cut = cut.resize((round(cut.width*k), round(cut.height*k)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 45, 2))
        x, y = (W-cut.width)//2, (H-cut.height)//2
        canvas = backdrop()
        shadow = Image.new('L', (W, H), 0)
        ImageDraw.Draw(shadow).ellipse((x+cut.width*0.04, y+cut.height-46, x+cut.width*0.98, y+cut.height+22), fill=80)
        canvas.paste((120, 104, 82), (0, 0), shadow.filter(ImageFilter.GaussianBlur(24)))
        canvas.paste(cut, (x, y), cut)
        canvas.save(out/f'{name}-{colour}.png')
