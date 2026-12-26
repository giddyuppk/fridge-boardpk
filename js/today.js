/* "What to cook today": recipes whose main ingredients are all in the fridge or kitchen and in date. */
(function () {
  'use strict';
  var B = window.Board, el = App.el, DISHES = window.DISHES;

  function tile(found, note) {
    return '<button type="button" class="made" data-act="dish" data-id="' + found.index + '">' +
      App.dishPicture(found.dish) + '<b>' + found.dish.name + '</b><small>' + note(found) + '</small></button>';
  }

  var group = null;  // category being shown; kept while you look at a dish

  // Only these are checked. Spices, oil, nuts and the like are taken to be at home.
  var CHECKED = ['Vegetables', 'Fruit', 'Dairy', 'Meat and fish', 'Grains and dals', 'Bakery'];

  function render() {
    var shown = DISHES.map(function (dish, index) {
      return { dish: dish, index: index, main: dish.ingredients.filter(function (id) {
        return CHECKED.indexOf(B.byId[id].section) >= 0;
      }) };
    }).filter(function (f) { return f.main.length && f.main.every(B.have); });
    // Same categories as the diary, leaving out the empty ones.
    var groups = window.DISH_GROUPS.filter(function (name) {
      return shown.some(function (f) { return f.dish.group === name; });
    });
    if (groups.indexOf(group) < 0) { group = groups[0] || null; }
    var names = shown.map(function (f) { return f.dish.name; })
      .filter(function (name, n, list) { return list.indexOf(name) === n; });
    var line = names.length + (names.length === 1 ? ' dish' : ' dishes') +
      ' you can make now. Spices, oil and nuts are not checked.';
    if (!names.length) { line = ''; }
    var note = function () { return 'ready to cook'; };

    el('today-line').textContent = line;
    el('today-groups').innerHTML = groups.map(function (name) {
      return '<button type="button" data-act="group" data-id="' + name + '"' +
        (name === group ? ' class="on"' : '') + '>' + name + '</button>';
    }).join('');
    el('today-list').innerHTML = shown.filter(function (f) { return f.dish.group === group; })
      .map(function (f) { return tile(f, note); }).join('') ||
      '<div class="empty">Add what you have to Fridge and Kitchen, then look again.</div>';
  }

  App.screens.today = render;
  window.addEventListener('hashchange', function () {
    if (location.hash !== '#today' && location.hash !== '#recipes') { group = null; }
  });
  el('today-open').addEventListener('click', function () { location.hash = 'today'; });
  App.onTap(el('today'), function (act, id) {
    if (act === 'home') { location.hash = ''; }
    if (act === 'group') { group = id; el('today-list').scrollTop = 0; render(); }
    if (act === 'dish') { App.openDish(+id); }
  });
})();
