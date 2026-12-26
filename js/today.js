/* "What to cook today": recipes whose every ingredient is in the fridge or kitchen and in date. */
(function () {
  'use strict';
  var B = window.Board, el = App.el, DISHES = window.DISHES;

  function tile(found, note) {
    return '<button type="button" class="made" data-act="dish" data-id="' + found.index + '">' +
      App.dishPicture(found.dish) + '<b>' + found.dish.name + '</b><small>' + note(found) + '</small></button>';
  }

  function render() {
    var seen = {};
    var all = DISHES.map(function (dish, index) {
      return { dish: dish, index: index, need: dish.ingredients.filter(function (id) { return !B.have(id); }) };
    }).filter(function (f) {  // a dish listed in two categories is shown once
      if (seen[f.dish.name]) { return false; }
      seen[f.dish.name] = true;
      return true;
    });
    var ready = all.filter(function (f) { return !f.need.length; });
    var shown = ready, note = function (f) { return f.dish.group; };
    var line = ready.length + (ready.length === 1 ? ' dish' : ' dishes') + ' you can make now';
    if (!ready.length) {
      // Nothing matches in full, so say so and show the nearest ones.
      shown = all.filter(function (f) { return f.need.length <= 2 && f.need.length < f.dish.ingredients.length; })
        .sort(function (a, b) { return a.need.length - b.need.length; });
      note = function (f) { return 'need ' + f.need.map(function (id) { return B.byId[id].name; }).join(', '); };
      line = shown.length ? 'Nothing has every ingredient yet. These are only 1 or 2 short.' : '';
    }
    el('today-line').textContent = line;
    el('today-list').innerHTML = shown.map(function (f) { return tile(f, note); }).join('') ||
      '<div class="empty">Add what you have to Fridge and Kitchen, then look again.</div>';
  }

  App.screens.today = render;
  el('today-open').addEventListener('click', function () { location.hash = 'today'; });
  App.onTap(el('today'), function (act, id) {
    if (act === 'home') { location.hash = ''; }
    if (act === 'dish') { App.openDish(+id); }
  });
})();
