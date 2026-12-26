/* The Fridge and Kitchen screens. */
(function () {
  'use strict';
  var B = window.Board, el = App.el;
  var NAMES = { fridge: 'Fridge', kitchen: 'Kitchen' };
  var asking = null; // item whose "Remove?" question is showing

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function flag(useBy) {
    var left = useBy - B.today();
    if (left < 0) { return 'Expired'; }
    if (left === 0) { return 'Use today'; }
    if (left <= 2) { return 'Use in ' + left + (left === 1 ? ' day' : ' days'); }
    var d = new Date(useBy * 864e5);
    var year = left > 180 ? '/' + String(d.getUTCFullYear()).slice(2) : '';
    return 'Use by ' + two(d.getUTCDate()) + '/' + two(d.getUTCMonth() + 1) + year;
  }
  function button(act, id, cls, label, aria) {
    return '<button type="button" data-act="' + act + '" data-id="' + id + '" class="' + cls + '"' +
      (aria ? ' aria-label="' + aria + '"' : '') + '>' + label + '</button>';
  }
  function card(line) {
    var item = B.byId[line.id];
    if (asking === line.id) {
      return '<div class="card"><div class="ask"><b>Added by mistake?</b><div>' +
        button('remove', line.id, 'danger', 'Remove') + button('keep', line.id, '', 'Keep') + '</div></div></div>';
    }
    return '<div class="card' + (line.useBy - B.today() <= 2 ? ' urgent' : '') + '">' +
      '<span class="thumb">' + App.picture(item) + '</span>' +
      '<div class="info"><b>' + item.name + '</b><span class="status"><em>' + flag(line.useBy) + '</em></span></div>' +
      button('ask', line.id, 'more', '&middot;&middot;&middot;', 'Options for ' + item.name) +
      '<div class="actions"><div class="stepper">' +
      button('less', line.id, '', '&minus;', 'Less ' + item.name) + '<span>' + App.amount(item, line.qty) + '</span>' +
      button('plus', line.id, '', '+', 'More ' + item.name) + '</div>' +
      button('finish', line.id, 'finish', 'Finished', 'Finished: ' + item.name) + '</div></div>';
  }

  Object.keys(NAMES).forEach(function (place) {
    var shelf = el(place).querySelector('.shelf');
    var tabs = el(place).querySelector('.sections');
    var section = 'All';
    function render() {
      var scroll = shelf.scrollTop;
      var lines = B.stockIn(place);
      // One button per category that has something here, in the same order as Add item.
      var sections = B.items.map(function (i) { return i.section; }).filter(function (name, n, all) {
        return all.indexOf(name) === n && lines.some(function (l) { return B.byId[l.id].section === name; });
      });
      if (sections.indexOf(section) < 0) { section = 'All'; }
      tabs.innerHTML = (sections.length ? ['All'].concat(sections) : []).map(function (name) {
        return '<button type="button" data-act="section" data-id="' + name + '"' +
          (name === section ? ' class="on"' : '') + '>' + name + '</button>';
      }).join('');
      shelf.innerHTML = lines.filter(function (l) { return section === 'All' || B.byId[l.id].section === section; })
        .map(card).join('') +
        '<button type="button" class="card add" data-act="open">+ Add item</button>';
      shelf.scrollTop = scroll;
    }
    window.addEventListener('hashchange', function () { if (location.hash !== '#' + place) { section = 'All'; } });
    App.screens[place] = render;
    App.onTap(el(place), function (name, id) {
      if (name === 'section') { section = id; asking = null; shelf.scrollTop = 0; render(); return; }
      var item = B.byId[id];
      asking = name === 'ask' ? id : null;
      if (name === 'home') { location.hash = ''; return; }
      if (name === 'finish') {
        App.undoable(function () { B.finish(id, place); }, item.name + ' is on the To buy list');
      }
      if (name === 'remove') { App.undoable(function () { B.removeStock(id, place); }, item.name + ' removed'); }
      if (name === 'less') { B.changeStock(id, place, -1); }
      if (name === 'plus') { B.changeStock(id, place, 1); }
      if (name === 'open') {
        App.picker.open('Put in the ' + NAMES[place].toLowerCase(), function (itemId) { B.addStock(itemId, place); },
          function (itemId) {
            var line = B.stockIn(place).filter(function (l) { return l.id === itemId; })[0];
            return line ? App.amount(B.byId[itemId], line.qty) + ' here' : '';
          });
      }
      render();
    });
  });
})();
