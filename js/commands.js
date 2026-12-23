/* Turns a spoken sentence into a command. No screen or microphone code here. */
(function (root) {
  'use strict';
  var NUMBERS = { a: 1, an: 1, one: 1, two: 2, to: 2, too: 2, three: 3, four: 4, for: 4, five: 5, six: 6,
    seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, half: 0.5 };
  // Other words people may say for library items.
  var ALSO = { 'wheat flour': 'atta', 'wheat': 'atta', 'doodh': 'milk', 'dahi': 'curd', 'yogurt': 'curd', 'yoghurt': 'curd',
    'aloo': 'potato', 'pyaz': 'onion', 'tamatar': 'tomato', 'palak': 'spinach', 'egg': 'eggs', 'chili': 'chilli',
    'chilli': 'chilli', 'green chili': 'chilli', 'toor dal': 'toor', 'tur dal': 'toor', 'arhar dal': 'toor',
    'sooji': 'rava', 'suji': 'rava', 'cumin': 'jeera', 'haldi': 'turmeric', 'cooking oil': 'oil',
    'coriander leaves': 'coriander', 'brinjal': 'eggplant', 'beerakaya': 'ridgegourd', 'sorakaya': 'bottlegourd', 'lauki': 'bottlegourd',
    'kakarakaya': 'bittergourd', 'karela': 'bittergourd', 'panasa': 'jackfruit', 'royyalu': 'prawns', 'prawn': 'prawns',
    'nuvvulu': 'sesame', 'murmura': 'puffedrice', 'yellow cucumber': 'dosakaya', 'elaichi': 'cardamom', 'vankaya': 'eggplant', 'bendakaya': 'okra', 'dondakaya': 'ivygourd', 'kovakkai': 'ivygourd',
    'mamidikaya': 'rawmango', 'mango raw': 'rawmango', 'bellam': 'jaggery', 'allam': 'ginger', 'palli': 'peanuts', 'kathirikai': 'eggplant', 'okra': 'okra', 'bhindi': 'okra', 'vendakkai': 'okra',
    'lady finger': 'okra', 'ladyfinger': 'okra', 'karuveppilai': 'curryleaves', 'murungakkai': 'drumstick',
    'plantain': 'rawbanana', 'vellam': 'jaggery', 'perungayam': 'hing', 'thengai': 'coconut', 'thakkali': 'tomato', 'baingan': 'eggplant', 'capsicum': 'bellpepper',
    'sabudana': 'sago', 'semolina': 'rava', 'cold drink': 'softdrink', 'sunflower oil': 'oil', 'muskmelon': 'cantaloupe',
    'gram flour': 'besan', 'all purpose flour': 'maida', 'fox nuts': 'makhana', 'mineral water': 'water', 'dhania': 'coriander', 'biscuit': 'biscuits', 'banana': 'banana' };

  function number(word) {
    if (/^\d+(\.\d+)?$/.test(word)) { return +word; }
    return NUMBERS.hasOwnProperty(word) ? NUMBERS[word] : null;
  }
  function singular(s) { return s.replace(/(oes)$/, 'o').replace(/s$/, ''); }

  function find(name, items) {
    if (ALSO.hasOwnProperty(name)) { return ALSO[name]; }
    var wanted = singular(name);
    var hit = items.filter(function (item) {
      var n = item.name.toLowerCase();
      return item.id !== 'misc' && (n === name || singular(n) === wanted || item.id === name);
    })[0];
    if (hit) { return hit.id; }
    var other = Object.keys(ALSO).filter(function (k) { return singular(k) === wanted; })[0];
    return other ? ALSO[other] : null;
  }

  // "two", "500 grams", "half kg" at the start of the words. Removes what it uses.
  function amount(words) {
    var n = number(words[0]);
    if (n === null || words.length < 2) { return null; }
    words.shift();
    if (words[0] === 'a' && n === 0.5) { words.shift(); }
    var unit = null;
    var m = /^(kg|kgs|kilo|kilos|gram|grams|g|litre|litres|liter|liters|packet|packets|bunch|bunches|dozen)$/.exec(words[0]);
    if (m && words.length > 1) {
      words.shift();
      unit = /^k/.test(m[1]) ? 'kg' : /^g/.test(m[1]) ? 'g' : m[1];
      if (unit === 'dozen') { n *= 12; unit = null; }
    }
    if (words[0] === 'of' && words.length > 1) { words.shift(); }
    return { n: n, unit: unit };
  }

  // The quantity in the item's own unit.
  function quantity(said, item) {
    if (!said) { return null; }
    if (item.unit === 'g') {
      if (said.unit === 'kg') { return said.n * 1000; }
      return said.unit === 'g' || said.n >= 10 ? said.n : said.n * item.qty;
    }
    if (said.unit === 'g') { return item.unit === 'kg' || item.unit === 'L' ? said.n / 1000 : null; }
    return said.n;
  }

  function parse(text, items) {
    var t = String(text).toLowerCase().replace(/[^a-z0-9. ]/g, ' ').replace(/\.(?!\d)/g, ' ')
      .replace(/(\d)(kg|g)\b/g, '$1 $2').replace(/\s+/g, ' ').trim();
    var m;
    if (/expir|going bad|use first/.test(t)) { return { type: 'expiring' }; }
    if (/timer|minute|\bmins?\b/.test(t)) {
      m = /(\d+|[a-z]+) ?(?:minutes?|mins?)\b/.exec(t);
      var minutes = m && number(m[1]);
      return minutes ? { type: 'timer', minutes: minutes } : { type: 'unknown' };
    }
    m = /^(add|at|and|buy|remove|delete) (.+)$/.exec(t);
    if (!m) { return { type: 'unknown' }; }
    var removing = m[1] === 'remove' || m[1] === 'delete';
    var words = m[2].replace(/ (to|in|from) (the |my )?(shopping |to buy |buy )?list$/, '').split(' ');
    var said = amount(words);
    var name = words.join(' ');
    var id = find(name, items);
    var item = items.filter(function (i) { return i.id === id; })[0];
    if (removing) { return { type: 'remove', id: id, name: name }; }
    return item ? { type: 'add', id: id, qty: quantity(said, item) } : { type: 'unknown-item', name: name };
  }

  root.parseCommand = parse;
})(typeof window !== 'undefined' ? window : global);
