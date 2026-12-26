/* After cooking: what got used? Lists the dish's ingredients that are at home. */
(function () {
  'use strict';
  var B = window.Board, el = App.el;
  var ids = [], before = '', done = null;

  function lines(id) {
    return ['fridge', 'kitchen'].reduce(function (all, place) {
      return all.concat(B.stockIn(place).filter(function (l) { return l.id === id; })
        .map(function (l) { return { place: place, qty: l.qty }; }));
    }, []);
  }
  function button(act, id, label, aria) {
    return '<button type="button" data-act="' + act + '" data-id="' + id + '" aria-label="' + aria + '">' + label + '</button>';
  }
  function row(id) {
    var item = B.byId[id];
    var at = lines(id)[0];
    return '<div class="usedrow' + (at ? '' : ' gone') + '"><span class="thumb">' + App.picture(item) + '</span>' +
      '<b>' + item.name + '</b>' + (at ?
        '<div class="stepper">' + button('less', id, '&minus;', 'Used some ' + item.name) +
        '<span>' + App.amount(item, at.qty) + '</span>' + button('plus', id, '+', 'More ' + item.name) + '</div>' +
        '<button type="button" class="finish" data-act="finish" data-id="' + id + '">Finished</button>' :
        '<small>Finished, on To buy</small>') + '</div>';
  }
  function render() { el('used-list').innerHTML = ids.map(row).join(''); }
  function close() { el('used').hidden = true; }

  // wanted: item ids of what was cooked. Does nothing if none of them are at home.
  App.askUsed = function (wanted, after) {
    ids = wanted.filter(function (id, n) { return wanted.indexOf(id) === n && lines(id).length; });
    if (!ids.length) { return; }
    before = B.snapshot();
    done = after;
    el('used').hidden = false;
    el('used-list').scrollTop = 0;
    render();
  };

  window.addEventListener('hashchange', close);
  App.onTap(el('used'), function (act, id) {
    if (act === 'close') {
      close();
      var was = before;
      if (B.snapshot() !== was) {
        App.toast('Fridge and Kitchen updated', function () { B.restore(was); App.refresh(); });
      }
      if (done) { done(); }
      return;
    }
    var at = lines(id);
    if (!at.length) { return; }
    if (act === 'less') { B.changeStock(id, at[0].place, -1); }
    if (act === 'plus') { B.changeStock(id, at[0].place, 1); }
    if (act === 'finish') { at.forEach(function (l) { B.finish(id, l.place); }); }
    render();
  });
})();
