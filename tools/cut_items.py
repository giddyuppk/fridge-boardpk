"""Cuts the item pictures out of the sheets in design/. Run from the project root:
   python tools/cut_items.py
Each sheet is listed row by row: (top, bottom, column edges, item ids). '-' skips a picture."""
from PIL import Image, ImageDraw

def cols(*edges): return [(edges[i], edges[i + 1]) for i in range(0, len(edges), 2)]

FRUIT = cols(7,210, 215,419, 425,625, 631,832, 838,1041, 1047,1248)
VEG = cols(9,182, 187,361, 367,538, 544,714, 720,890, 896,1067, 1073,1246)
KIT = cols(11,214, 218,420, 424,625, 630,831, 837,1037, 1043,1244)
TEN = cols(5,128, 130,252, 254,378, 380,503, 505,628, 630,753, 755,877, 879,1003, 1005,1127, 1129,1249)
SIX = cols(8,210, 217,419, 425,624, 631,832, 838,1040, 1047,1245)

SHEETS = {
 'Colorful Fruit Icon Grid.png': [
  (23,236, FRUIT, 'apple orange banana apricot plum lemon'),
  (242,447, FRUIT, 'peach cherries kiwi grapes watermelon strawberries'),
  (453,655, FRUIT, 'blueberries dragonfruit melon pomegranate pineapple lime'),
  (661,851, FRUIT, 'raspberry mango fig coconut avocado dates'),
  (857,1044, FRUIT, 'bloodorange persimmon starfruit papaya guava cantaloupe'),
  (1050,1250, FRUIT[:1], 'custardapple')],
 'Vegetable Icon Grid Infographic.png': [
  (38,244, VEG, 'cabbage lettuce - spinach potato celery asparagus'),
  (251,450, VEG, 'radish broccoli artichoke tomato cucumber eggplant carrot'),
  (457,646, VEG, 'beans pumpkin peas mushroom beetroot onion corn'),
  (653,835, VEG, 'cauliflower redpepper zucchini bellpepper sweetpotato chayote endive'),
  (842,1023, VEG, 'greens springonion leek redcabbage yam parsnip garlic'),
  (1031,1221, VEG[:3], 'ginger coriander mint')],
 'Comprehensive Kitchen Grocery Grid.png': [
  (15,217, KIT, 'milk buttermilk curd paneer butter ghee'),
  (227,434, KIT, 'eggs atta rice idlirice riceflour rava'),
  (443,636, KIT, 'toor uradwhole urad moong chana salt'),
  (645,832, KIT, 'oil jeera mustard saunf tamarind drychilli'),
  (841,1017, KIT, 'cashews almonds peanuts - cereal formula'),
  (1026,1250, KIT, 'water tendercoconut - - spices -')],
 'Other Items Grocery and Household Grid.png': [
  (86,226, TEN, 'bread pav buns pizzabase rusk biscuits cake croissant khari toast'),
  (236,372, TEN, 'chips namkeen bhujia popcorn makhana cookies crackers chocolates candy energybar'),
  (382,523, TEN, 'ketchup mayonnaise soysauce vinegar chutney pickle jam honey peanutbutter schezwan'),
  (537,678, TEN, 'tea coffee greentea juice coconutmilk softdrink soda squash energydrink milkshake'),
  (689,818, cols(5,150, 151,296, 297,443, 444,596, 597,749, 750,907, 908,1063, 1064,1249),
   'frozenpeas frozencorn fries paratha nuggets momos icecream readymeal'),
  (829,953, cols(4,115, 116,229, 231,343, 347,458, 461,576, 579,691, 693,806, 808,921, 922,1036, 1037,1147, 1148,1248),
   'poha oats vermicelli pasta noodles papad sago besan maida bakingsoda bakingpowder'),
  (962,1092, cols(6,117, 118,230, 232,345, 346,454, 456,561, 562,668, 671,785, 786,898, 899,1014, 1015,1131, 1132,1249),
   'dishwash dishtablets detergent softener floorcleaner toiletcleaner sponge scrubber tissues papertowels garbagebags'),
  (1103,1252, cols(6,117, 119,230, 232,345, 346,455, 456,567, 568,680, 682,794, 797,908, 909,1018, 1019,1133, 1135,1249),
   'shampoo conditioner soap bodywash toothpaste toothbrush facewash moisturiser deodorant handwash fragrance')],
 'South Indian Ingredient Icon Grid.png': [
  (83,357, SIX, 'chilli curryleaves drumstick okra rawbanana ashgourd'),
  (370,638, SIX, 'gongura ivygourd rawmango chicken fish chickpeas'),
  (652,916, SIX, 'rajma ragi sambarpowder rasampowder pepper hing'),
  (934,1213, SIX, 'fenugreek jaggery sugar turmeric redchilli garam')],
 # names sit at different heights here, so each picture has its own bottom edge
 'Indian Ingredients Infographic Grid.png': [
  (26,258, [(16,303)], 'dosakaya'),
  (26,258, [(328,615)], 'ridgegourd'),
  (26,258, [(640,927)], 'bottlegourd'),
  (26,258, [(952,1239)], 'bittergourd'),
  (336,569, [(16,303)], 'jackfruit'),
  (336,553, [(328,615)], 'mutton'),
  (336,569, [(640,927)], 'prawns'),
  (336,570, [(952,1239)], 'basmati'),
  (646,864, [(16,303)], 'ricerava'),
  (646,866, [(328,615)], 'puffedrice'),
  (646,854, [(640,927)], 'starchsheets'),
  (646,866, [(952,1239)], 'sesame'),
  (956,1184, [(16,303)], 'ajwain'),
  (956,1159, [(328,615)], 'cardamom'),
  (956,1174, [(640,927)], 'saffron'),
  (956,1157, [(952,1239)], 'wholespices')]
}

def ink(p): return min(p) < 238

def is_label(cell, top, bottom):
    """A short band of grey-black marks is lettering, not part of the picture."""
    if bottom - top > 30: return False
    px = [p for p in cell.crop((0, top, cell.width, bottom)).get_flattened_data() if ink(p)]
    grey = sum(1 for p in px if max(p) - min(p) < 30)
    dark = sum(1 for p in px if max(p) < 110)
    return grey > 0.85 * len(px) and dark > 0.15 * len(px)

def without_label(cell):
    rows = [any(ink(cell.getpixel((x, y))) for x in range(cell.width)) for y in range(cell.height)]
    bands, start = [], None
    for y, on in enumerate(rows + [False]):
        if on and start is None: start = y
        if not on and start is not None:
            bands.append((start, y)); start = None
    while bands and (is_label(cell, *bands[-1]) or bands[-1][1] - bands[-1][0] < 9): bands.pop()
    return cell.crop((0, 0, cell.width, min(cell.height, bands[-1][1] + 1)))

# Here the lettering touches the picture's shadow, so it is found by its black ink instead.
TOUCHING = set("""atta avocado bakingpowder bakingsoda bellpepper besan bodywash cereal chana chutney coconutmilk
drychilli energydrink facewash fig formula fries frozencorn frozenpeas jeera moisturiser mustard oil papertowels
paratha peanutbutter pumpkin readymeal sago saunf schezwan soap softener spices tamarind tendercoconut urad
uradwhole water curryleaves okra gongura ivygourd rawmango chickpeas rajma ragi fenugreek jaggery sugar""".split())

def above_ink(cell):
    for y in range(int(cell.height * 0.5), cell.height):
        black = 0
        for x in range(cell.width):
            p = cell.getpixel((x, y))
            if max(p) < 70 and max(p) - min(p) < 18: black += 1
        if black >= 5: return cell.crop((0, 0, cell.width, y - 4))
    return cell

def cut(cell):
    pad = Image.new('RGB', (cell.width + 4, cell.height + 4), (255, 255, 255))
    pad.paste(cell, (2, 2))
    marked = pad.copy()
    ImageDraw.floodfill(marked, (0, 0), (255, 0, 255), thresh=14)
    alpha = Image.new('L', pad.size)
    alpha.putdata([0 if p == (255, 0, 255) else 255 for p in marked.get_flattened_data()])
    out = pad.convert('RGBA'); out.putalpha(alpha)
    out = out.crop(alpha.getbbox())
    out.thumbnail((120, 120), Image.LANCZOS)
    return out.quantize(255, method=Image.FASTOCTREE)

done = []
for name, rows in SHEETS.items():
    sheet = Image.open('design/' + name).convert('RGB')
    for top, bottom, columns, ids in rows:
        ids = ids.split()
        assert len(ids) == len(columns), (name, top, len(ids), len(columns))
        for item, (left, right) in zip(ids, columns):
            if item == '-': continue
            cell = sheet.crop((left + 7, top + 6, right - 7, bottom - 6))
            cut(without_label(above_ink(cell) if item in TOUCHING else cell)).save('assets/icons/%s.png' % item, optimize=True)
            done.append(item)
assert len(done) == len(set(done)), 'an id is used twice'
print(len(done), 'pictures')
