/* The Recipes screen: dish cards, one dish opened up, and "What can I cook?". */
(function () {
  'use strict';
  var B = window.Board, el = App.el, DISHES = window.DISHES;
  var open = null;      // index of the dish being looked at
  var group = window.DISH_GROUPS[0];
  var cooking = false;  // "What can I cook?" is on
  var ticked = {};
  var back = null;      // screen to return to, when a dish was opened from elsewhere

  function missing(dish) {
    return dish.ingredients.filter(function (id) { return !B.have(id) && !B.entry(id); });
  }
  function lacking(dish) {
    return dish.ingredients.filter(function (id) { return !B.have(id); });
  }
  function video(dish) {
    return dish.video || 'https://www.youtube.com/results?search_query=' + encodeURIComponent(dish.name + ' recipe');
  }

  function card(entry) {
    var need = lacking(entry.dish).length;
    return '<button type="button" class="dish" data-act="dish" data-id="' + entry.index + '">' +
      App.dishPicture(entry.dish) + '<span><b>' + entry.dish.name + '</b><small' +
      (need ? '' : ' class="ready"') + '>' + (need ? need + ' not at home' : 'All at home') + '</small></span></button>';
  }

  function grid() {
    var chosen = Object.keys(ticked);
    var list = DISHES.map(function (dish, index) {
      var uses = dish.ingredients.filter(function (id) { return ticked[id]; }).length;
      return { dish: dish, index: index, uses: uses, need: lacking(dish).length };
    });
    var picker;
    if (cooking) {
      list = list.filter(function (e) { return !chosen.length || e.uses; })
        .sort(function (a, b) { return b.uses - a.uses || a.need - b.need; });
      picker = '<div id="have">' + B.stockIn('fridge').map(function (line) {
        return '<button type="button" data-act="use" data-id="' + line.id + '"' +
          (ticked[line.id] ? ' class="on"' : '') + '>' + B.byId[line.id].name + '</button>';
      }).join('') + '</div>';
    } else {
      // One category at a time; "What can I cook?" looks through all of them.
      list = list.filter(function (e) { return e.dish.group === group; });
      picker = '<div id="groups">' + window.DISH_GROUPS.map(function (name) {
        return '<button type="button" data-act="group" data-id="' + name + '"' +
          (name === group ? ' class="on"' : '') + '>' + name + '</button>';
      }).join('') + '</div>';
    }
    return picker + '<div id="dishes">' + (list.map(card).join('') ||
      '<div class="empty">No saved recipe uses those yet.</div>') + '</div>';
  }

  function detail(dish) {
    var need = missing(dish);
    return '<div id="detail"><h2>' + dish.name + '</h2><div id="parts">' + dish.ingredients.map(function (id) {
      var state = B.have(id) ? 'have' : B.entry(id) ? 'listed' : 'none';
      var note = { have: 'at home', listed: 'on To buy', none: 'missing' }[state];
      return '<div class="part ' + state + '">' + App.picture(B.byId[id]) + '<b>' + B.byId[id].name + '</b><small>' + note + '</small></div>';
    }).join('') + '</div><div class="foot">' +
      '<a class="big main" target="_blank" rel="noopener" href="' + video(dish) + '">&#9654; Watch video</a>' +
      '<button type="button" class="big" data-act="cooked">I cooked this</button>' +
      (need.length ? '<button type="button" class="big" data-act="missing">Add ' + need.length +
        ' missing to To buy</button>' : '') + '</div></div>';
  }

  function render() {
    el('cook').className = cooking ? 'big main' : 'big';
    el('cook').hidden = open !== null;
    el('recipe-body').innerHTML = open === null ? grid() : detail(DISHES[open]);
  }

  App.screens.recipes = render;
  App.openDish = function (index) {
    open = index;
    back = location.hash.slice(1);
    location.hash = 'recipes';
  };
  // Leaving the screen starts it fresh next time.
  window.addEventListener('hashchange', function () {
    if (location.hash !== '#recipes') { open = null; back = null; cooking = false; ticked = {}; group = window.DISH_GROUPS[0]; }
  });
  App.onTap(el('recipes'), function (name, id) {
    if (name === 'home') {
      if (open === null) { location.hash = ''; return; }
      if (back) { location.hash = back; return; }
      open = null;
    }
    if (name === 'dish') { open = +id; }
    if (name === 'group') { group = id; }
    if (name === 'cook') { cooking = !cooking; ticked = {}; }
    if (name === 'use') { if (ticked[id]) { delete ticked[id]; } else { ticked[id] = true; } }
    if (name === 'missing') {
      var need = missing(DISHES[open]);
      App.undoable(function () { need.forEach(function (itemId) { B.add(itemId); }); }, need.length + ' added to To buy');
    }
    if (name === 'cooked') {
      var made = DISHES[open].name;
      if (B.cooked(B.today()).some(function (c) { return c.name === made; })) { App.toast('Already in today\'s diary'); }
      else {
        App.undoable(function () { B.cook(made); }, 'Added to today\'s diary');
        App.askUsed(DISHES[open].ingredients, render);
      }
    }
    if (name === 'timer') { App.timers.start(+id); }
    if (name === 'stop-timer') { App.timers.cancel(id); }
    if (name !== 'timer' && name !== 'stop-timer') { render(); }
  });
})();
