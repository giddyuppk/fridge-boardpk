/* The Cooking diary: what was cooked today, this week and this month. */
(function () {
  'use strict';
  var B = window.Board, el = App.el, DISHES = window.DISHES;
  var tab = 'week';     // 'today', 'week' or 'month'
  var adding = false;   // choosing what was cooked today
  var group = window.DISH_GROUPS[0];
  var fresh = [];       // dishes added since the chooser was opened

  // Asked once, when you finish choosing, for everything just added.
  function askUsed() {
    var wanted = [];
    fresh.forEach(function (name) { var dish = byName(name); if (dish) { wanted = wanted.concat(dish.ingredients); } });
    fresh = [];
    App.askUsed(wanted, render);
  }

  function byName(name) {
    for (var i = 0; i < DISHES.length; i++) { if (DISHES[i].name === name) { return DISHES[i]; } }
    return null;
  }
  function picture(name) {
    var dish = byName(name);
    return dish ? App.dishPicture(dish) : '<span class="pic"><span class="letter">' + App.escape(name.charAt(0)) + '</span></span>';
  }
  // A tile is a picture, a name and one line under it.
  function tile(name, note, act, on) {
    return '<' + (act ? 'button type="button" data-act="' + act + '" data-id="' + App.escape(name) + '"' : 'div') +
      ' class="made' + (on ? ' on' : '') + '">' + picture(name) + '<b>' + App.escape(name) + '</b><small>' + note +
      '</small></' + (act ? 'button' : 'div') + '>';
  }
  function times(n) { return n === 1 ? '1 time' : n + ' times'; }

  function chooser() {
    var done = B.cooked(B.today()).map(function (c) { return c.name; });
    return '<div class="chips">' + window.DISH_GROUPS.map(function (name) {
      return '<button type="button" data-act="group" data-id="' + name + '"' +
        (name === group ? ' class="on"' : '') + '>' + name + '</button>';
    }).join('') + '</div><div class="madelist">' + DISHES.filter(function (d) { return d.group === group; })
      .map(function (d) {
        var on = done.indexOf(d.name) >= 0;
        return tile(d.name, on ? '&#10003; cooked today' : 'tap to add', 'pick', on);
      }).join('') + '</div>';
  }

  function summary() {
    var from = tab === 'today' ? B.today() : tab === 'week' ? B.weekStart() : B.monthStart();
    var list = B.cooked(from);
    var total = list.reduce(function (sum, c) { return sum + c.count; }, 0);
    var line = list.length ? list.length + (list.length === 1 ? ' dish' : ' dishes') + ', cooked ' + times(total) : '';
    return '<div class="chips">' + [['today', 'Today'], ['week', 'This week'], ['month', 'This month']].map(function (t) {
      return '<button type="button" data-act="tab" data-id="' + t[0] + '"' + (t[0] === tab ? ' class="on"' : '') +
        '>' + t[1] + '</button>';
    }).join('') + '</div><p id="made-total">' + line + '</p><div class="madelist">' + (list.map(function (c) {
      return tab === 'today' ? tile(c.name, '&#10005; remove', 'unpick') : tile(c.name, times(c.count));
    }).join('') || '<div class="empty">Nothing added yet. Tap "What did you cook today?"</div>') + '</div>';
  }

  function render() {
    el('add-cooked').textContent = adding ? 'Done' : 'What did you cook today?';
    el('diary-title').textContent = adding ? 'Cooked today' : 'Cooking diary';
    el('diary-body').innerHTML = adding ? chooser() : summary();
  }

  App.screens.diary = render;
  window.addEventListener('hashchange', function () {
    if (location.hash !== '#diary') { tab = 'week'; adding = false; fresh = []; group = window.DISH_GROUPS[0]; }
  });
  el('diary-open').addEventListener('click', function () { location.hash = 'diary'; });
  App.onTap(el('diary'), function (act, id) {
    if (act === 'home') {
      if (!adding) { location.hash = ''; return; }
      adding = false;
      askUsed();
    }
    if (act === 'add') { adding = !adding; if (!adding) { tab = 'today'; askUsed(); } }
    if (act === 'tab') { tab = id; }
    if (act === 'group') { group = id; }
    if (act === 'pick') {
      if (B.cook(id)) { fresh.push(id); }
      else { B.uncook(id); fresh = fresh.filter(function (name) { return name !== id; }); }
    }
    if (act === 'unpick') { App.undoable(function () { B.uncook(id); }, 'Removed ' + id); }
    render();
  });
})();
