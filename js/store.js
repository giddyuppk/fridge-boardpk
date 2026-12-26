/* Item library, saved data and the suggestion rules. No screen code in here. */
(function (root) {
  'use strict';
  var KEY = 'fridgeBoard.v1';

  // id|name|section|unit|step|starting qty|place|keeps (days)|usually bought every (days)
  var ROWS = [
    'onion|Onion|Vegetables|kg|0.5|1|kitchen|30|10',
    'tomato|Tomato|Vegetables|kg|0.5|1|fridge|7|5',
    'potato|Potato|Vegetables|kg|0.5|1|kitchen|30|10',
    'spinach|Spinach|Vegetables|bunch|1|1|fridge|3|5',
    'chilli|Green chilli|Vegetables|g|100|100|fridge|10|7',
    'ginger|Ginger|Vegetables|g|100|100|fridge|20|15',
    'garlic|Garlic|Vegetables|g|100|100|kitchen|40|20',
    'coriander|Coriander|Vegetables|bunch|1|1|fridge|4|4',
    'mint|Mint leaves|Vegetables|bunch|1|1|fridge|4|7',
    'carrot|Carrot|Vegetables|kg|0.5|0.5|fridge|12|7',
    'beans|Green beans|Vegetables|kg|0.5|0.5|fridge|6|7',
    'cabbage|Cabbage|Vegetables|pcs|1|1|fridge|14|10',
    'cauliflower|Cauliflower|Vegetables|pcs|1|1|fridge|7|10',
    'eggplant|Brinjal|Vegetables|kg|0.5|0.5|fridge|7|7',
    'cucumber|Cucumber|Vegetables|kg|0.5|0.5|fridge|7|7',
    'bellpepper|Capsicum|Vegetables|kg|0.5|0.5|fridge|7|7',
    'redpepper|Red chilli|Vegetables|g|100|100|fridge|10|15',
    'peas|Peas|Vegetables|kg|0.5|0.5|fridge|7|7',
    'pumpkin|Pumpkin|Vegetables|kg|0.5|0.5|fridge|7|7',
    'beetroot|Beetroot|Vegetables|kg|0.5|0.5|fridge|7|7',
    'radish|Radish|Vegetables|kg|0.5|0.5|fridge|7|7',
    'mushroom|Mushroom|Vegetables|packet|1|1|fridge|4|14',
    'corn|Corn|Vegetables|pcs|1|2|fridge|4|14',
    'broccoli|Broccoli|Vegetables|pcs|1|1|fridge|7|14',
    'lettuce|Lettuce|Vegetables|pcs|1|1|fridge|5|14',
    'springonion|Spring onion|Vegetables|bunch|1|1|fridge|5|10',
    'sweetpotato|Sweet potato|Vegetables|kg|0.5|0.5|kitchen|30|20',
    'yam|Yam|Vegetables|kg|0.5|0.5|kitchen|30|20',
    'chayote|Chayote|Vegetables|kg|0.5|0.5|fridge|7|7',
    'zucchini|Zucchini|Vegetables|kg|0.5|0.5|fridge|7|7',
    'redcabbage|Red cabbage|Vegetables|pcs|1|1|fridge|14|20',
    'greens|Collard greens|Vegetables|bunch|1|1|fridge|4|10',
    'leek|Leek|Vegetables|kg|0.5|0.5|fridge|7|7',
    'celery|Celery|Vegetables|bunch|1|1|fridge|7|20',
    'asparagus|Asparagus|Vegetables|kg|0.5|0.5|fridge|7|7',
    'artichoke|Artichoke|Vegetables|pcs|1|2|fridge|7|30',
    'endive|Endive|Vegetables|kg|0.5|0.5|fridge|7|7',
    'parsnip|Parsnip|Vegetables|kg|0.5|0.5|fridge|7|7',
    'banana|Banana|Fruit|pcs|1|6|kitchen|5|5',
    'apple|Apple|Fruit|kg|0.5|1|fridge|14|7',
    'lemon|Lemon|Fruit|pcs|1|4|fridge|14|10',
    'coconut|Coconut|Fruit|pcs|1|1|kitchen|15|10',
    'orange|Orange|Fruit|kg|0.5|0.5|fridge|7|10',
    'mango|Mango|Fruit|kg|0.5|1|kitchen|5|7',
    'grapes|Grapes|Fruit|kg|0.5|0.5|fridge|7|10',
    'papaya|Papaya|Fruit|pcs|1|1|kitchen|5|10',
    'guava|Guava|Fruit|kg|0.5|0.5|fridge|7|10',
    'pomegranate|Pomegranate|Fruit|pcs|1|3|fridge|14|10',
    'watermelon|Watermelon|Fruit|pcs|1|1|kitchen|7|10',
    'melon|Melon|Fruit|pcs|1|1|kitchen|7|14',
    'cantaloupe|Muskmelon|Fruit|pcs|1|1|kitchen|5|14',
    'pineapple|Pineapple|Fruit|pcs|1|1|kitchen|5|20',
    'custardapple|Custard apple|Fruit|kg|0.5|0.5|fridge|7|10',
    'dates|Dates|Fruit|packet|1|1|kitchen|180|30',
    'fig|Fig|Fruit|kg|0.5|0.5|fridge|7|10',
    'kiwi|Kiwi|Fruit|pcs|1|4|fridge|14|14',
    'strawberries|Strawberries|Fruit|packet|1|1|fridge|3|14',
    'blueberries|Blueberries|Fruit|packet|1|1|fridge|5|30',
    'raspberry|Raspberry|Fruit|packet|1|1|fridge|3|30',
    'cherries|Cherries|Fruit|kg|0.5|0.5|fridge|7|10',
    'peach|Peach|Fruit|kg|0.5|0.5|fridge|7|10',
    'plum|Plum|Fruit|kg|0.5|0.5|fridge|7|10',
    'apricot|Apricot|Fruit|kg|0.5|0.5|fridge|7|10',
    'avocado|Avocado|Fruit|pcs|1|2|kitchen|5|14',
    'dragonfruit|Dragon fruit|Fruit|pcs|1|2|fridge|7|30',
    'starfruit|Star fruit|Fruit|kg|0.5|0.5|fridge|7|10',
    'persimmon|Persimmon|Fruit|kg|0.5|0.5|fridge|7|10',
    'bloodorange|Blood orange|Fruit|kg|0.5|0.5|fridge|7|10',
    'lime|Lime|Fruit|pcs|1|4|fridge|14|10',
    'milk|Milk|Dairy|L|0.5|1|fridge|2|2',
    'curd|Curd|Dairy|kg|0.5|0.5|fridge|5|4',
    'buttermilk|Buttermilk|Dairy|L|0.5|0.5|fridge|3|7',
    'paneer|Paneer|Dairy|g|100|200|fridge|4|7',
    'butter|Butter|Dairy|g|100|100|fridge|60|20',
    'ghee|Ghee|Dairy|L|0.5|0.5|kitchen|180|45',
    'eggs|Eggs|Dairy|pcs|6|6|fridge|14|7',
    'formula|Baby formula|Dairy|packet|1|1|kitchen|90|15',
    'curryleaves|Curry leaves|Vegetables|bunch|1|1|fridge|7|7',
    'drumstick|Drumstick|Vegetables|pcs|2|4|fridge|5|10',
    'okra|Ladies finger|Vegetables|kg|0.25|0.5|fridge|5|7',
    'rawbanana|Raw banana|Vegetables|pcs|1|3|kitchen|7|10',
    'ashgourd|Ash gourd|Vegetables|kg|0.5|0.5|fridge|10|20',
    'gongura|Gongura|Vegetables|bunch|1|2|fridge|4|7',
    'ivygourd|Ivy gourd|Vegetables|kg|0.25|0.5|fridge|6|10',
    'rawmango|Raw mango|Vegetables|pcs|1|2|fridge|10|10',
    'dosakaya|Dosakaya|Vegetables|kg|0.5|0.5|fridge|10|10',
    'ridgegourd|Ridge gourd|Vegetables|kg|0.25|0.5|fridge|6|10',
    'bottlegourd|Bottle gourd|Vegetables|pcs|1|1|fridge|7|14',
    'bittergourd|Bitter gourd|Vegetables|kg|0.25|0.5|fridge|6|14',
    'jackfruit|Raw jackfruit|Vegetables|kg|0.5|0.5|fridge|4|30',
    'mutton|Mutton|Meat and fish|kg|0.5|0.5|fridge|2|14',
    'prawns|Prawns|Meat and fish|kg|0.25|0.5|fridge|2|21',
    'chicken|Chicken|Meat and fish|kg|0.5|1|fridge|2|10',
    'fish|Fish|Meat and fish|kg|0.5|0.5|fridge|2|14',
    'atta|Atta|Grains and dals|kg|1|5|kitchen|90|30',
    'rice|Rice|Grains and dals|kg|1|5|kitchen|180|30',
    'idlirice|Idli rice|Grains and dals|kg|1|2|kitchen|180|30',
    'riceflour|Rice flour|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'rava|Rava|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'maida|Maida|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'besan|Besan|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'poha|Poha|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'oats|Oats|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'toor|Toor dal|Grains and dals|kg|0.5|1|kitchen|180|30',
    'moong|Moong dal|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'urad|Urad dal split|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'uradwhole|Urad dal whole|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'chana|Chana dal|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'sago|Sago|Grains and dals|kg|0.5|0.5|kitchen|120|30',
    'vermicelli|Vermicelli|Grains and dals|packet|1|1|kitchen|180|30',
    'noodles|Noodles|Grains and dals|packet|1|2|kitchen|180|20',
    'pasta|Pasta|Grains and dals|packet|1|1|kitchen|180|30',
    'cereal|Cereal|Grains and dals|packet|1|1|kitchen|120|30',
    'papad|Papad|Grains and dals|packet|1|1|kitchen|180|45',
    'chickpeas|Chickpeas|Grains and dals|kg|0.5|0.5|kitchen|180|45',
    'rajma|Rajma|Grains and dals|kg|0.5|0.5|kitchen|180|45',
    'ragi|Ragi flour|Grains and dals|kg|0.5|1|kitchen|90|30',
    'sambarpowder|Sambar powder|Spices and oil|g|100|200|kitchen|180|45',
    'rasampowder|Rasam powder|Spices and oil|g|100|100|kitchen|180|45',
    'pepper|Black pepper|Spices and oil|g|100|100|kitchen|365|90',
    'hing|Asafoetida|Spices and oil|g|50|50|kitchen|365|90',
    'fenugreek|Fenugreek seeds|Spices and oil|g|100|100|kitchen|365|120',
    'jaggery|Jaggery|Spices and oil|kg|0.5|0.5|kitchen|180|30',
    'basmati|Basmati rice|Grains and dals|kg|1|1|kitchen|180|45',
    'ricerava|Rice rava|Grains and dals|kg|0.5|0.5|kitchen|90|45',
    'puffedrice|Puffed rice|Grains and dals|packet|1|1|kitchen|60|30',
    'starchsheets|Rice starch sheets|Grains and dals|packet|1|1|kitchen|30|90',
    'sesame|Sesame seeds|Spices and oil|g|100|100|kitchen|180|60',
    'ajwain|Ajwain|Spices and oil|g|50|50|kitchen|365|180',
    'cardamom|Cardamom|Spices and oil|g|50|50|kitchen|365|90',
    'saffron|Saffron|Spices and oil|g|1|1|kitchen|365|180',
    'wholespices|Whole spices|Spices and oil|g|100|100|kitchen|365|90',
    'oil|Oil|Spices and oil|L|0.5|1|kitchen|180|30',
    'salt|Salt|Spices and oil|kg|0.5|1|kitchen|365|60',
    'sugar|Sugar|Spices and oil|kg|0.5|1|kitchen|365|30',
    'turmeric|Turmeric|Spices and oil|g|100|100|kitchen|365|60',
    'redchilli|Chilli powder|Spices and oil|g|100|100|kitchen|365|60',
    'drychilli|Dried chilli|Spices and oil|g|100|100|kitchen|365|60',
    'jeera|Jeera|Spices and oil|g|100|100|kitchen|365|60',
    'mustard|Mustard seeds|Spices and oil|g|100|100|kitchen|365|60',
    'saunf|Fennel seeds|Spices and oil|g|100|100|kitchen|365|60',
    'garam|Garam masala|Spices and oil|g|100|100|kitchen|180|45',
    'spices|Mixed spices|Spices and oil|g|100|100|kitchen|365|60',
    'tamarind|Tamarind|Spices and oil|g|100|200|kitchen|365|60',
    'bakingsoda|Baking soda|Spices and oil|g|100|100|kitchen|365|60',
    'bakingpowder|Baking powder|Spices and oil|g|100|100|kitchen|365|60',
    'cashews|Cashews|Nuts and snacks|g|100|200|kitchen|180|45',
    'almonds|Almonds|Nuts and snacks|g|100|200|kitchen|180|45',
    'peanuts|Peanuts|Nuts and snacks|g|100|250|kitchen|180|30',
    'makhana|Makhana|Nuts and snacks|packet|1|1|kitchen|90|15',
    'namkeen|Namkeen|Nuts and snacks|packet|1|1|kitchen|90|15',
    'bhujia|Bhujia|Nuts and snacks|packet|1|1|kitchen|90|15',
    'chips|Chips|Nuts and snacks|packet|1|2|kitchen|60|10',
    'popcorn|Popcorn|Nuts and snacks|packet|1|1|kitchen|90|15',
    'crackers|Crackers|Nuts and snacks|packet|1|1|kitchen|90|15',
    'chocolates|Chocolates|Nuts and snacks|packet|1|1|kitchen|90|15',
    'candy|Candy|Nuts and snacks|packet|1|1|kitchen|90|15',
    'energybar|Energy bar|Nuts and snacks|packet|1|1|kitchen|90|15',
    'bread|Bread|Bakery|packet|1|1|kitchen|4|4',
    'pav|Pav|Bakery|packet|1|1|kitchen|4|7',
    'buns|Burger buns|Bakery|packet|1|1|kitchen|4|7',
    'pizzabase|Pizza base|Bakery|packet|1|1|fridge|7|20',
    'biscuits|Biscuits|Bakery|packet|1|2|kitchen|90|10',
    'cookies|Cookies|Bakery|packet|1|1|kitchen|60|15',
    'rusk|Rusk|Bakery|packet|1|1|kitchen|90|15',
    'toast|Toast|Bakery|packet|1|1|kitchen|4|7',
    'khari|Khari|Bakery|packet|1|1|kitchen|30|15',
    'cake|Cake|Bakery|pcs|1|1|fridge|4|30',
    'croissant|Croissant|Bakery|pcs|1|2|kitchen|3|30',
    'ketchup|Ketchup|Sauces|pcs|1|1|fridge|90|45',
    'jam|Jam|Sauces|pcs|1|1|fridge|90|45',
    'honey|Honey|Sauces|pcs|1|1|kitchen|365|90',
    'pickle|Pickle|Sauces|pcs|1|1|kitchen|365|90',
    'chutney|Green chutney|Sauces|pcs|1|1|fridge|5|14',
    'peanutbutter|Peanut butter|Sauces|pcs|1|1|kitchen|180|45',
    'mayonnaise|Mayonnaise|Sauces|pcs|1|1|fridge|90|45',
    'soysauce|Soy sauce|Sauces|pcs|1|1|fridge|90|45',
    'vinegar|Vinegar|Sauces|pcs|1|1|kitchen|365|90',
    'schezwan|Schezwan sauce|Sauces|pcs|1|1|fridge|90|45',
    'tea|Tea|Drinks|g|100|250|kitchen|365|30',
    'coffee|Coffee|Drinks|g|100|200|kitchen|365|30',
    'greentea|Green tea|Drinks|packet|1|1|kitchen|365|60',
    'water|Mineral water|Drinks|pcs|1|2|kitchen|180|7',
    'tendercoconut|Tender coconut|Drinks|pcs|1|2|fridge|4|7',
    'juice|Fruit juice|Drinks|L|0.5|1|fridge|7|14',
    'coconutmilk|Coconut milk|Drinks|pcs|1|1|fridge|30|15',
    'softdrink|Soft drink|Drinks|L|0.5|1|fridge|30|14',
    'soda|Soda|Drinks|pcs|1|1|fridge|30|15',
    'squash|Squash|Drinks|pcs|1|1|fridge|30|15',
    'energydrink|Energy drink|Drinks|pcs|1|1|fridge|30|15',
    'milkshake|Milkshake|Drinks|pcs|1|1|fridge|3|15',
    'frozenpeas|Frozen peas|Frozen|packet|1|1|fridge|90|20',
    'frozencorn|Frozen corn|Frozen|packet|1|1|fridge|90|20',
    'fries|French fries|Frozen|packet|1|1|fridge|90|20',
    'paratha|Frozen paratha|Frozen|packet|1|1|fridge|90|20',
    'nuggets|Nuggets|Frozen|packet|1|1|fridge|90|20',
    'momos|Momos|Frozen|packet|1|1|fridge|90|20',
    'icecream|Ice cream|Frozen|packet|1|1|fridge|90|20',
    'readymeal|Ready meal|Frozen|packet|1|1|fridge|90|20',
    'detergent|Detergent|Household|kg|0.5|1|kitchen|730|30',
    'dishwash|Dishwash|Household|pcs|1|1|kitchen|730|30',
    'dishtablets|Dishwasher tablets|Household|pcs|1|1|kitchen|730|30',
    'softener|Fabric softener|Household|pcs|1|1|kitchen|730|30',
    'floorcleaner|Floor cleaner|Household|pcs|1|1|kitchen|730|30',
    'toiletcleaner|Toilet cleaner|Household|pcs|1|1|kitchen|730|30',
    'sponge|Sponge|Household|pcs|1|1|kitchen|730|30',
    'scrubber|Scrubber|Household|pcs|1|1|kitchen|730|30',
    'tissues|Tissues|Household|pcs|1|1|kitchen|730|30',
    'papertowels|Paper towels|Household|pcs|1|1|kitchen|730|30',
    'garbagebags|Garbage bags|Household|pcs|1|1|kitchen|730|30',
    'fragrance|Bathroom freshener|Household|pcs|1|1|kitchen|730|30',
    'soap|Soap|Personal care|pcs|1|2|kitchen|730|30',
    'shampoo|Shampoo|Personal care|pcs|1|1|kitchen|730|45',
    'conditioner|Conditioner|Personal care|pcs|1|1|kitchen|730|45',
    'bodywash|Body wash|Personal care|pcs|1|1|kitchen|730|45',
    'handwash|Handwash|Personal care|pcs|1|1|kitchen|730|45',
    'facewash|Face wash|Personal care|pcs|1|1|kitchen|730|45',
    'toothpaste|Toothpaste|Personal care|pcs|1|1|kitchen|730|45',
    'toothbrush|Toothbrush|Personal care|pcs|1|1|kitchen|730|45',
    'moisturiser|Moisturiser|Personal care|pcs|1|1|kitchen|730|45',
    'deodorant|Deodorant|Personal care|pcs|1|1|kitchen|730|45',
    'misc|Misc item|Other|pcs|1|1|kitchen|30|30'
  ];
  var NO_PICTURE = 'misc'.split(' ');
  var items = ROWS.map(function (row) {
    var f = row.split('|');
    return { id: f[0], name: f[1], section: f[2], unit: f[3], step: +f[4], qty: +f[5],
      place: f[6], keeps: +f[7], every: +f[8], picture: NO_PICTURE.indexOf(f[0]) < 0 };
  });
  var byId = {};
  items.forEach(function (item) { byId[item.id] = item; });

  // Days are saved as whole numbers (days since 1970, local date) so date sums stay simple.
  function today() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  }

  // Made-up starting data so the screens have something to show.
  function sample() {
    var t = today();
    var s = { list: [], stock: [], bought: {}, finished: {}, dismissed: {} };
    [['milk', 2], ['eggs', 12], ['onion', 1], ['atta', 5], ['spinach', 2]].forEach(function (p) {
      s.list.push({ id: p[0], qty: p[1], ticked: false });
    });
    ['oil', 'paneer', 'banana'].forEach(function (id) { s.bought[id] = [t - 12, t - 6]; });
    function put(id, ago) {
      s.stock.push({ id: id, qty: byId[id].qty, added: t - ago, useBy: t - ago + byId[id].keeps });
    }
    put('paneer', 6);
    ['curd', 'tomato', 'butter', 'carrot', 'lemon'].forEach(function (id) { put(id, 1); });
    ['rice', 'toor', 'sugar', 'salt', 'tea', 'turmeric', 'jeera'].forEach(function (id) { put(id, 10); });
    s.reminders = [{ key: 1, text: 'Soak dal', day: t }, { key: 2, text: 'Set curd', day: t }];
    return s;
  }

  var state;
  var storageOk = true;
  function load() {
    var raw = null;
    try { raw = root.localStorage.getItem(KEY); } catch (e) { storageOk = false; }
    if (raw) {
      try {
        var saved = JSON.parse(raw);
        if (saved && saved.list && saved.stock && saved.bought) { state = saved; return; }
      } catch (e) { /* fall through and keep a copy of the unreadable data */ }
      try { root.localStorage.setItem(KEY + '.damaged', raw); } catch (e) { storageOk = false; }
    }
    state = sample();
    save();
  }
  function save() {
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true; }
    catch (e) { storageOk = false; }
  }

  function entry(id) {
    for (var i = 0; i < state.list.length; i++) { if (state.list[i].id === id) { return state.list[i]; } }
    return null;
  }
  function round(n) { return Math.round(n * 100) / 100; }

  // qty is optional: without it the item gets its usual step or starting amount.
  function add(id, qty) {
    var e = entry(id);
    if (e) { e.qty = round(e.qty + (qty || byId[id].step)); }
    else { state.list.push({ id: id, qty: qty || byId[id].qty, ticked: false }); }
    delete state.finished[id];
    save();
  }
  // Something with no picture: kept on the one Misc line, under the words that were said.
  function addMisc(label) {
    var e = entry('misc');
    if (!e) { add('misc'); entry('misc').label = label; }
    else { e.label = e.label ? e.label + ', ' + label : label; }
    save();
  }
  function change(id, direction) {
    var e = entry(id);
    if (!e) { return; }
    e.qty = round(Math.max(byId[id].step, e.qty + direction * byId[id].step));
    save();
  }
  function tick(id) { var e = entry(id); if (e) { e.ticked = !e.ticked; save(); } }
  function remove(id) {
    state.list = state.list.filter(function (e) { return e.id !== id; });
    delete state.finished[id];
    save();
  }
  function dismiss(id) { state.dismissed[id] = today() + 1; save(); }

  // Reminders, oldest day first. Unfinished ones stay until ticked off.
  function reminders() { return (state.reminders || []).slice().sort(function (a, b) { return a.day - b.day; }); }
  function remind(text, day) {
    var all = state.reminders || (state.reminders = []);
    if (all.some(function (r) { return r.text === text && r.day === day; })) { return false; }
    var key = all.reduce(function (max, r) { return Math.max(max, r.key); }, 0) + 1;
    all.push({ key: key, text: text, day: day });
    save();
    return true;
  }
  function clearReminder(key) {
    state.reminders = (state.reminders || []).filter(function (r) { return r.key !== key; });
    save();
  }

  // The cooking diary: one entry per dish per day.
  function weekStart() { return today() - (today() + 3) % 7; }  // Monday
  function monthStart() { return today() - (new Date().getDate() - 1); }
  // False if that dish is already down for today.
  function cook(name) {
    var t = today();
    var all = state.cooked || [];
    if (all.some(function (c) { return c.name === name && c.day === t; })) { return false; }
    // Nothing older than this month and this week is ever shown, so two months is plenty.
    state.cooked = all.filter(function (c) { return c.day > t - 62; }).concat({ name: name, day: t });
    save();
    return true;
  }
  function uncook(name) {
    var t = today();
    state.cooked = (state.cooked || []).filter(function (c) { return c.name !== name || c.day !== t; });
    save();
  }
  // Dishes cooked on or after the given day, most often first.
  function cooked(from) {
    var counts = {};
    (state.cooked || []).forEach(function (c) {
      if (c.day >= from && c.day <= today()) { counts[c.name] = (counts[c.name] || 0) + 1; }
    });
    return Object.keys(counts).map(function (name) { return { name: name, count: counts[name] }; })
      .sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
  }

  function startFresh() {
    state = { list: [], stock: [], bought: {}, finished: {}, dismissed: {}, reminders: [] };
    save();
  }
  // Loads a backup file. Anything unrecognised in it is left out. False if it is not a backup.
  function importData(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { return false; }
    if (!data || !Array.isArray(data.list) || !Array.isArray(data.stock) || !data.bought) { return false; }
    function known(x) { return x && byId.hasOwnProperty(x.id) && typeof x.qty === 'number'; }
    var bought = {};
    Object.keys(data.bought).forEach(function (id) {
      if (byId.hasOwnProperty(id) && Array.isArray(data.bought[id])) { bought[id] = data.bought[id].filter(isFinite); }
    });
    state = {
      list: data.list.filter(known),
      stock: data.stock.filter(function (lot) { return known(lot) && isFinite(lot.useBy); }),
      bought: bought, finished: data.finished || {}, dismissed: data.dismissed || {},
      cooked: (data.cooked || []).filter(function (c) { return c && typeof c.name === 'string' && isFinite(c.day); }),
      reminders: (data.reminders || []).filter(function (r) { return r && typeof r.text === 'string' && isFinite(r.day); })
    };
    save();
    return true;
  }

  // Moves every ticked item into stock. Returns how many moved.
  function doneShopping() {
    var t = today();
    var done = state.list.filter(function (e) { return e.ticked; });
    done.forEach(function (e) {
      // A fresh purchase replaces any out-of-date lot of the same thing.
      state.stock = state.stock.filter(function (lot) { return lot.id !== e.id || lot.useBy >= t; });
      state.stock.push({ id: e.id, qty: e.qty, added: t, useBy: t + byId[e.id].keeps });
      var dates = state.bought[e.id] || [];
      if (dates[dates.length - 1] !== t) { dates.push(t); }
      state.bought[e.id] = dates.slice(-6);
      delete state.dismissed[e.id];
    });
    state.list = state.list.filter(function (e) { return !e.ticked; });
    save();
    return done.length;
  }

  function placeOf(lot) { return lot.place || byId[lot.id].place; }

  // What is in the fridge or kitchen: one line per item, soonest use-by first.
  function stockIn(place) {
    var lines = {};
    state.stock.forEach(function (lot) {
      if (placeOf(lot) !== place) { return; }
      var line = lines[lot.id];
      if (!line) { lines[lot.id] = { id: lot.id, qty: lot.qty, useBy: lot.useBy }; }
      else { line.qty = round(line.qty + lot.qty); line.useBy = Math.min(line.useBy, lot.useBy); }
    });
    return Object.keys(lines).map(function (id) { return lines[id]; })
      .sort(function (a, b) { return a.useBy - b.useBy; });
  }
  // Something already at home, added by hand. Not a purchase, so no history.
  function addStock(id, place) {
    var t = today();
    state.stock = state.stock.filter(function (lot) { return lot.id !== id || lot.useBy >= t; });
    state.stock.push({ id: id, qty: byId[id].qty, place: place, added: t, useBy: t + byId[id].keeps });
    save();
  }
  function removeStock(id, place) {
    state.stock = state.stock.filter(function (lot) { return lot.id !== id || placeOf(lot) !== place; });
    save();
  }
  // The - and + buttons. More goes on the newest purchase, less comes off the oldest.
  // Never below one step: "Finished" is how something leaves the shelf.
  function changeStock(id, place, direction) {
    var lots = state.stock.filter(function (lot) { return lot.id === id && placeOf(lot) === place; })
      .sort(function (a, b) { return a.useBy - b.useBy; });
    if (!lots.length) { return; }
    var step = byId[id].step;
    if (direction > 0) { lots[lots.length - 1].qty = round(lots[lots.length - 1].qty + step); save(); return; }
    var total = lots.reduce(function (sum, lot) { return sum + lot.qty; }, 0);
    var take = Math.min(step, round(total - step));
    lots.forEach(function (lot) {
      if (take <= 0) { return; }
      var used = Math.min(lot.qty, take);
      lot.qty = round(lot.qty - used);
      take = round(take - used);
    });
    state.stock = state.stock.filter(function (lot) { return lot.qty > 0; });
    save();
  }
  // Used up: off the shelf and onto the list. Purchase history is left alone.
  function finish(id, place) {
    if (!entry(id)) { add(id); }
    removeStock(id, place);
  }

  // Average of the last two gaps between purchases, else the library's usual interval.
  function interval(id) {
    var d = state.bought[id] || [];
    var n = d.length;
    if (n >= 3) { return Math.max(1, Math.round((d[n - 1] - d[n - 3]) / 2)); }
    if (n === 2) { return Math.max(1, d[1] - d[0]); }
    return byId[id].every;
  }
  function expired(id) {
    var lots = state.stock.filter(function (lot) { return lot.id === id; });
    return lots.length > 0 && lots.every(function (lot) { return lot.useBy < today(); });
  }
  function days(n) { return n === 1 ? '1 day' : n + ' days'; }

  // Every item not on the list, most urgent first. "due" marks the ones to suggest.
  function ranked() {
    var t = today();
    var out = [];
    items.forEach(function (item) {
      var id = item.id;
      if (id === 'misc' || entry(id) || state.dismissed[id] > t) { return; }
      var d = state.bought[id] || [];
      var every = interval(id);
      var since = d.length ? t - d[d.length - 1] : null;
      var r = { id: id, late: false, due: false, score: 0, note: '' };
      if (expired(id)) {
        r.late = r.due = true; r.score = 100; r.note = 'Past its use-by date';
      } else if (state.finished[id]) {
        r.due = true; r.score = 50; r.note = 'You finished it';
      } else if (since !== null) {
        r.score = since / every;
        r.due = since >= every;
        r.note = 'Last bought ' + days(since) + ' ago, you usually buy every ' + every;
      } else { return; }
      out.push(r);
    });
    return out.sort(function (a, b) { return b.score - a.score; });
  }

  function count(place) { return stockIn(place).length; }
  // In the fridge or kitchen and still within its date.
  function have(id) { return state.stock.some(function (lot) { return lot.id === id && lot.useBy >= today(); }); }

  load();
  root.Board = {
    items: items, byId: byId, today: today, ranked: ranked, interval: interval, startFresh: startFresh, importData: importData, reminders: reminders, remind: remind, clearReminder: clearReminder, count: count, have: have, stockIn: stockIn, addStock: addStock, removeStock: removeStock, changeStock: changeStock, finish: finish,
    entry: entry, add: add, addMisc: addMisc, change: change, tick: tick, remove: remove, dismiss: dismiss,
    doneShopping: doneShopping,
    cook: cook, uncook: uncook, cooked: cooked, weekStart: weekStart, monthStart: monthStart,
    list: function () { return state.list; },
    state: function () { return state; },
    snapshot: function () { return JSON.stringify(state); },
    restore: function (text) { state = JSON.parse(text); save(); },
    storageOk: function () { return storageOk; }
  };
})(typeof window !== 'undefined' ? window : global);
