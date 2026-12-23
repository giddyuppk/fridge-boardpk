/* Which dish photo each recipe shows (assets/dishes/<key>.png). Similar dishes share one.
   A recipe not listed here shows its main ingredient instead. */
(function (root) {
  'use strict';
  var LIST = {
    tamarindrice: 'Pulihora (tamarind rice); Gongura pulihora; Mango rice',
    lemonrice: 'Lemon rice',
    coconutrice: 'Coconut rice (kobbari annam); Ghee rice; Bagara rice',
    tomatorice: 'Tomato rice',
    biryani: 'Andhra chicken biryani; Veg biryani; Egg biryani',
    vegpulao: 'Vegetable pulao; Mint rice; Curry leaf rice',
    curdrice: 'Curd rice',
    sambarrice: 'Sambar rice; Bisi bele bath',
    pongal: 'Ven pongal; Kichidi',
    idli: 'Idli',
    dosa: 'Dosa; Masala dosa; Rava dosa; Karam dosa; Ragi dosa',
    pesarattu: 'Pesarattu; MLA pesarattu; Adai',
    upma: 'Upma; Semiya upma; Atukula upma',
    meduvada: 'Garelu (medu vada); Garelu',
    punugulu: 'Punugulu; Mysore bajji; Potato bonda; Kuzhi paniyaram',
    mirchibajji: 'Bajji; Mirchi bajji; Banana bajji',
    appam: 'Appam',
    puttu: 'Puttu',
    pappu: 'Tomato pappu; Gongura pappu; Palakura pappu; Mamidikaya pappu; Dosakaya pappu; Beerakaya pappu; Cabbage pappu; Mudda pappu',
    sambar: 'Andhra sambar; Munagakaya sambar; Vankaya sambar; Mixed vegetable sambar; Dosakaya sambar; Pappu charu; Onion sambar; Vegetable sambar; Tiffin sambar',
    rasam: 'Pachi pulusu; Tomato rasam; Pepper rasam; Lemon rasam',
    guttivankaya: 'Gutti vankaya kura; Vankaya tomato kura',
    chickencurry: 'Gongura chicken; Andhra chicken curry; Kodi kura; Chicken kuzhambu; Chettinad chicken',
    fishpulusu: 'Chepala pulusu; Meen kuzhambu (fish)',
    prawncurry: 'Royyala iguru',
    muttoncurry: 'Andhra mutton curry',
    eggcurry: 'Egg curry',
    vegcurry: 'Tomato koora; Dosakaya koora; Beerakaya koora; Sorakaya koora; Aloo tomato curry; Vegetable kurma; Avial; Panasa pottu koora',
    okrapulusu: 'Bendakaya pulusu; Vatha kuzhambu; Kara kuzhambu',
    beansporiyal: 'Beans poriyal; Beans carrot curry; Cabbage poriyal; Cabbage koora',
    potatofry: 'Aloo vepudu',
    greens: 'Keerai masiyal (greens)',
    coconutchutney: 'Coconut chutney',
    tomatopachadi: 'Tomato pachadi; Onion chutney',
    gongurapachadi: 'Gongura pachadi; Curry leaf thogayal',
    kandipodi: 'Kandi podi; Idli podi; Karivepaku podi',
    murukku: 'Murukku; Janthikalu',
    chekkalu: 'Chekkalu',
    pakoda: 'Onion pakoda; Palli pakodi; Vankaya pakodi',
    masalavada: 'Masala vada',
    sundal: 'Chundal; Sundal peanut salad',
    payasam: 'Paramannam; Bellam payasam; Semiya payasam; Paruppu payasam; Palathalikalu',
    kesari: 'Ravva kesari',
    laddu: 'Sunnundalu; Rava laddu; Boondi laddu; Ragi ladoo',
    ariselu: 'Ariselu',
    bobbatlu: 'Bobbatlu; Bobbatlu (puran poli)',
    kaja: 'Kaja (madatha kaja); Tapeswaram kaja',
    jangri: 'Jangri',
    pootharekulu: 'Pootharekulu',
    mysorepak: 'Mysore pak; Coconut burfi'
  };
  var of = {};
  Object.keys(LIST).forEach(function (key) {
    LIST[key].split('; ').forEach(function (name) { of[name] = key; });
  });
  root.DISH_PHOTOS = Object.keys(LIST);
  root.photoOf = function (name) { return of.hasOwnProperty(name) ? of[name] : null; };
})(typeof window !== 'undefined' ? window : global);
