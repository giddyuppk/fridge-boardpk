// Checks the suggestion and shopping rules. Run: node tools/test_store.js
var assert = require('assert');
var saved = {};
global.localStorage = { getItem: function (k) { return saved[k] || null; }, setItem: function (k, v) { saved[k] = v; } };
require('../js/store.js');
var B = global.Board, t = B.today();
function due() { return B.ranked().filter(function (r) { return r.due; }).map(function (r) { return r.id; }); }
function empty() { B.restore(JSON.stringify({ list: [], stock: [], bought: {}, finished: {}, dismissed: {} })); }

assert.deepStrictEqual(due().sort(), ['banana', 'oil', 'paneer']);
assert.strictEqual(due()[0], 'paneer', 'expired comes first');

empty();
B.state().bought.milk = [t - 2];
assert.deepStrictEqual(due(), ['milk'], 'one purchase uses the library interval');
B.state().bought.milk = [t - 20, t - 10, t - 4];
assert.strictEqual(B.interval('milk'), 8, 'average of the last two gaps');
assert.deepStrictEqual(due(), []);
B.state().bought.milk = [t - 10, t - 5];
assert.deepStrictEqual(due(), ['milk']);
B.dismiss('milk');
assert.deepStrictEqual(due(), [], 'dismissed for a day');

empty();
B.add('milk'); B.add('milk'); B.add('rice');
assert.strictEqual(B.entry('milk').qty, 1.5);
B.change('milk', -1); B.change('milk', -1); B.change('milk', -1);
assert.strictEqual(B.entry('milk').qty, 0.5, 'never below one step');
B.tick('milk');
assert.strictEqual(B.doneShopping(), 1);
assert.strictEqual(B.list().length, 1, 'unticked items stay');
assert.strictEqual(B.count('fridge'), 1);
assert.deepStrictEqual(B.state().bought.milk, [t]);
assert.strictEqual(B.state().stock[0].useBy, t + 2);

empty();
B.addStock('milk', 'fridge'); B.addStock('milk', 'fridge'); B.addStock('rice', 'kitchen');
assert.strictEqual(B.stockIn('fridge').length, 1);
assert.strictEqual(B.stockIn('fridge')[0].qty, 2);
assert.deepStrictEqual(B.state().bought, {}, 'adding by hand is not a purchase');
B.finish('milk', 'fridge');
assert.strictEqual(B.count('fridge'), 0);
assert.strictEqual(B.entry('milk').qty, 1);
B.addStock('milk', 'fridge'); B.finish('milk', 'fridge');
assert.strictEqual(B.entry('milk').qty, 1, 'already on the list, not doubled');
assert.deepStrictEqual(B.state().bought, {});
assert.strictEqual(B.count('kitchen'), 1);
B.state().stock.push({ id: 'curd', qty: 1, added: t - 9, useBy: t - 1 });
B.addStock('butter', 'fridge');
assert.strictEqual(B.stockIn('fridge')[0].id, 'curd', 'soonest use-by first');

require('../js/dishes.js');
global.DISHES.forEach(function (d) {
  assert.ok(B.byId[d.picture], d.name + ': unknown picture ' + d.picture);
  assert.strictEqual(new Set(d.ingredients).size, d.ingredients.length, d.name + ': repeated ingredient');
  d.ingredients.forEach(function (id) { assert.ok(B.byId[id], d.name + ': unknown ingredient ' + id); });
});
empty();
B.addStock('milk', 'fridge');
assert.strictEqual(B.have('milk'), true);
B.state().stock[0].useBy = t - 1;
assert.strictEqual(B.have('milk'), false, 'expired does not count');

empty();
assert.deepStrictEqual(B.reminders(), [], 'older saved data has no reminders');
assert.strictEqual(B.remind('Soak dal', t + 1), true);
assert.strictEqual(B.remind('Soak dal', t + 1), false, 'not added twice');
B.remind('Gas booking', t - 1);
assert.strictEqual(B.reminders()[0].text, 'Gas booking', 'oldest first');
B.clearReminder(B.reminders()[0].key);
assert.strictEqual(B.reminders().length, 1);

require('../js/commands.js');
function p(s) { return global.parseCommand(s, B.items); }
assert.deepStrictEqual(p('add milk'), { type: 'add', id: 'milk', qty: null });
assert.deepStrictEqual(p('Add two milk.'), { type: 'add', id: 'milk', qty: 2 });
assert.strictEqual(p('add wheat flour').id, 'atta');
assert.strictEqual(p('add tomatoes to the list').id, 'tomato');
assert.strictEqual(p('add 500 grams paneer').qty, 500);
assert.strictEqual(p('add 2 paneer').qty, 400);
assert.strictEqual(p('add half kg onion').qty, 0.5);
assert.strictEqual(p('add 250g onion').qty, 0.25);
assert.strictEqual(p('add a dozen eggs').qty, 12);
assert.strictEqual(p('remove eggs').type, 'remove');
assert.deepStrictEqual(p('start a 10 minute timer'), { type: 'timer', minutes: 10 });
assert.deepStrictEqual(p('five minute timer'), { type: 'timer', minutes: 5 });
assert.strictEqual(p('what is expiring').type, 'expiring');
assert.deepStrictEqual(p('add dosa batter'), { type: 'unknown-item', name: 'dosa batter' });
assert.strictEqual(p('hello there').type, 'unknown');
empty();
B.add('milk', 2); B.add('milk', 1);
assert.strictEqual(B.entry('milk').qty, 3);
B.addMisc('dosa batter'); B.addMisc('tissues');
assert.strictEqual(B.entry('misc').label, 'dosa batter, tissues');

B.startFresh();
assert.strictEqual(B.list().length + B.reminders().length + B.ranked().length, 0);
B.add('milk'); var copy = B.snapshot(); B.startFresh();
assert.strictEqual(B.importData(copy), true);
assert.strictEqual(B.entry('milk').qty, 1);
assert.strictEqual(B.importData('not a backup'), false);
assert.strictEqual(B.importData('{"list":[{"id":"nope","qty":1}],"stock":[],"bought":{}}'), true);
assert.strictEqual(B.list().length, 0, 'unknown items are left out');

var fs = require('fs');
B.items.forEach(function (i) {
  if (i.picture) { assert.ok(fs.existsSync(__dirname + '/../assets/icons/' + i.id + '.png'), 'no file for ' + i.id); }
  assert.ok(i.qty > 0 && i.step > 0 && i.keeps > 0 && i.every > 0 && /^(fridge|kitchen)$/.test(i.place), i.id);
});
assert.strictEqual(p('add brinjal').id, 'eggplant');
assert.strictEqual(p('add capsicum').id, 'bellpepper');
assert.strictEqual(p('add frozen peas').id, 'frozenpeas');
assert.strictEqual(p('add coconut milk').id, 'coconutmilk');
assert.strictEqual(new Set(global.DISHES.map(function (d) { return d.group + d.name; })).size, global.DISHES.length);
global.DISH_GROUPS.forEach(function (g) { console.log(g, global.DISHES.filter(function (d) { return d.group === g; }).length); });
assert.strictEqual(p('add ladies finger').id, 'okra');
assert.strictEqual(p('add curry leaves').id, 'curryleaves');
assert.strictEqual(p('add vellam').id, 'jaggery');
assert.strictEqual(p('add dondakaya').id, 'ivygourd');
assert.strictEqual(p('add raw mango').id, 'rawmango');
assert.strictEqual(p('add gongura').id, 'gongura');
assert.strictEqual(p('add sorakaya').id, 'bottlegourd');
assert.strictEqual(p('add yellow cucumber').id, 'dosakaya');
// Every photo is used by a real recipe and its file is there.
require('../js/dishes.js'); require('../js/photos.js');
var fs = require('fs'), path = require('path');
var names = global.DISHES.map(function (d) { return d.name; });
global.DISH_PHOTOS.forEach(function (key) {
  assert.ok(fs.existsSync(path.join(__dirname, '../assets/dishes', key + '.png')), key);
  assert.ok(names.some(function (n) { return global.photoOf(n) === key; }), 'unused photo ' + key);
});
// Cooking diary
empty();
assert.strictEqual(B.cook('Idli'), true);
assert.strictEqual(B.cook('Idli'), false, 'once a day');
B.state().cooked.push({ name: 'Idli', day: B.weekStart() - 1 }, { name: 'Dosa', day: B.weekStart() });
assert.deepStrictEqual(B.cooked(B.today()), [{ name: 'Idli', count: 1 }]);
assert.strictEqual(B.cooked(B.weekStart()).filter(function (c) { return c.name === 'Idli'; })[0].count, 1, 'last week is left out');
assert.strictEqual(B.cooked(B.weekStart() - 7)[0].count, 2);
assert.strictEqual(new Date((B.weekStart()) * 864e5).getUTCDay(), 1, 'weeks start on Monday');
assert.strictEqual(new Date((B.monthStart()) * 864e5).getUTCDate(), 1);
B.uncook('Idli');
assert.deepStrictEqual(B.cooked(B.today()).map(function (c) { return c.name; }).indexOf('Idli'), -1);
// Quantity buttons on the shelf
empty();
B.addStock('milk', 'fridge');
B.changeStock('milk', 'fridge', 1);
assert.strictEqual(B.stockIn('fridge')[0].qty, 1.5);
B.state().stock.push({ id: 'milk', qty: 0.5, added: t, useBy: t });
B.changeStock('milk', 'fridge', -1);
assert.strictEqual(B.stockIn('fridge')[0].qty, 1.5, 'oldest is used up first');
assert.strictEqual(B.state().stock.length, 1);
B.changeStock('milk', 'fridge', -1); B.changeStock('milk', 'fridge', -1); B.changeStock('milk', 'fridge', -1);
assert.strictEqual(B.stockIn('fridge')[0].qty, 0.5, 'never below one step');
console.log('All rules pass');
