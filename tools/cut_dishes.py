"""Cuts the dish photos out of design/dish1.png to dish4.png. Run from the project root."""
from PIL import Image, ImageDraw

COLS = [(15, 247), (266, 495), (513, 743), (761, 991), (1009, 1242)]
TOPS = [23, 272, 520, 768, 1008]
# The bottom edge of each picture, just above its printed name.
SHEETS = [
 ('dish1.png', [204, 450, 696, 938, 1176],
  'tamarindrice lemonrice coconutrice tomatorice biryani vegpulao curdrice sambarrice pongal idli dosa '
  'pesarattu upma meduvada punugulu mirchibajji appam puttu pappu sambar rasam guttivankaya chickencurry '
  'fishpulusu prawncurry', {'idli': 455, 'guttivankaya': 1172}),
 ('dish2.png', [208, 478, 723, 958, 1199],
  'muttoncurry eggcurry vegcurry okrapulusu beansporiyal potatofry greens coconutchutney tomatopachadi '
  'gongurapachadi kandipodi murukku chekkalu pakoda masalavada sundal payasam kesari laddu ariselu '
  'bobbatlu kaja jangri pootharekulu mysorepak', {'vegcurry': 205, 'beansporiyal': 205}),
 ('dish3.png', [207, 454, 702, 945, 1192],
  'uttapam idiyappam parotta poorimasala morkuzhambu poondukuzhambu okrafry brinjalfry rawbananafry ivygourdfry cauliflowerfry carrotporiyal beetrootporiyal mushroomfry ashgourdkootu greenpachadi mintchutney peanutchutney mixture seedai sakkaraipongal carrothalwa kozhukattai suzhiyan badusha', {'poondukuzhambu': 449, 'mushroomfry': 698, 'greenpachadi': 942, 'mixture': 941})]

def cut(cell):
    pad = Image.new('RGB', (cell.width + 4, cell.height + 4), (255, 255, 255))
    pad.paste(cell, (2, 2))
    marked = pad.copy()
    ImageDraw.floodfill(marked, (0, 0), (255, 0, 255), thresh=14)
    alpha = Image.new('L', pad.size)
    alpha.putdata([0 if p == (255, 0, 255) else 255 for p in marked.get_flattened_data()])
    # Keep only the piece joined to the middle, which drops slivers of the card border.
    ImageDraw.floodfill(alpha, (alpha.width // 2, alpha.height // 2), 128)
    alpha = alpha.point(lambda v: 255 if v == 128 else 0)
    out = pad.convert('RGBA'); out.putalpha(alpha)
    out = out.crop(alpha.getbbox())
    out.thumbnail((180, 180), Image.LANCZOS)
    return out.quantize(255, method=Image.FASTOCTREE)

for name, bottoms, ids, special in SHEETS:
    sheet = Image.open('design/' + name).convert('RGB')
    for n, key in enumerate(ids.split()):
        row, col = divmod(n, 5)
        box = (COLS[col][0], TOPS[row], COLS[col][1], special.get(key, bottoms[row]))
        cut(sheet.crop(box)).save('assets/dishes/%s.png' % key, optimize=True)

# dish4.png is a 3 x 3 sheet.
sheet = Image.open('design/dish4.png').convert('RGB')
for n, key in enumerate('chickenfry chicken65 eggfry fishfry prawnfry muttonfry eggpodimas anchovyfry chickenpepperfry'.split()):
    row, col = divmod(n, 3)
    left, right = [(17, 406), (433, 822), (847, 1236)][col]
    top, bottom = [(20, 340), (436, 752), (852, 1162)][row]
    cut(sheet.crop((left, top, right, bottom))).save('assets/dishes/%s.png' % key, optimize=True)
print('done')
