(function () {
  'use strict';

  var SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24"><path d="M20 15A8.5 8.5 0 019 4a8.5 8.5 0 1011 11z" fill="currentColor"/></svg>';

  function el(id) { return document.getElementById(id); }

  // A tap on the sun/moon button lasts until the next automatic change (7 am or 7 pm).
  var manual = null;
  var wasNightByClock = null;

  function tick() {
    var now = new Date();
    var byClock = now.getHours() >= 19 || now.getHours() < 7;
    if (byClock !== wasNightByClock) { manual = null; wasNightByClock = byClock; }
    el('clock').innerHTML = App.clock(now);
    el('date').textContent = App.date(now);
    var night = manual === null ? byClock : manual;
    document.body.className = night ? 'night' : '';
    el('night').innerHTML = night ? SUN : MOON;
  }

  function render() {
    var B = window.Board;
    var items = function (n) { return n + (n === 1 ? ' item' : ' items'); };
    el('count-tobuy').textContent = items(B.list().length);
    el('count-fridge').textContent = items(B.count('fridge'));
    el('count-kitchen').textContent = items(B.count('kitchen'));
    el('count-reminders').textContent = B.reminders().filter(function (r) { return r.day <= B.today(); }).length + ' today';
  }

  Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (tile) {
    tile.addEventListener('click', function () {
      var page = { 'To buy': 'tobuy', Fridge: 'fridge', Kitchen: 'kitchen', Recipes: 'recipes', Reminders: 'reminders' }[tile.getAttribute('data-name')];
      if (page) { location.hash = page; }
    });
  });
  el('night').addEventListener('click', function () {
    manual = document.body.className !== 'night';
    tick();
  });

  App.screens.home = render;
  var day = window.Board.today();
  setInterval(function () {
    if (window.Board.today() !== day) { day = window.Board.today(); App.refresh(); }
  }, 60000);
  tick();
  setInterval(tick, 5000);
})();
