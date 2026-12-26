/* The To buy screen. */
(function () {
  'use strict';
  var B = window.Board, el = App.el, undoable = App.undoable;
  var asking = null; // item whose "Remove?" question is showing

  function button(act, id, cls, label, aria) {
    return '<button type="button" data-act="' + act + '" data-id="' + id + '" class="' + cls + '"' +
      (aria ? ' aria-label="' + aria + '"' : '') + '>' + label + '</button>';
  }

  function card(e) {
    var item = B.byId[e.id];
    var name = e.label ? App.escape(e.label) : item.name;
    if (asking === e.id) {
      return '<div class="card"><div class="ask"><b>Remove ' + item.name + '?</b><div>' +
        button('remove', e.id, 'danger', 'Remove') + button('keep', e.id, '', 'Keep') + '</div></div></div>';
    }
    return '<div class="card' + (e.ticked ? ' ticked' : '') + '">' +
      button('tick', e.id, 'thumb', App.picture(item), 'In basket: ' + item.name) +
      '<div class="info"><b>' + name + '</b><div class="stepper">' +
      button('less', e.id, '', '&minus;', 'Less ' + item.name) + '<span>' + App.amount(item, e.qty) + '</span>' +
      button('more', e.id, '', '+', 'More ' + item.name) + '</div></div>' +
      button('ask', e.id, 'more', '&middot;&middot;&middot;', 'Options for ' + item.name) + '</div>';
  }

  function tip(r) {
    var item = B.byId[r.id];
    return '<div class="tip' + (r.late ? ' late' : '') + '"><span class="thumb">' + App.picture(item) + '</span>' +
      '<div class="text"><b>' + item.name + '</b><small>' + r.note + '</small></div>' +
      button('dismiss', r.id, 'no', '&times;', 'Not now: ' + item.name) +
      button('accept', r.id, 'plus', '+', 'Add ' + item.name) + '</div>';
  }

  function render() {
    var list = B.list();
    var scroll = el('cards').scrollTop;
    el('cards').innerHTML = list.map(card).join('') +
      '<button type="button" class="card add" data-act="open">+ Add item</button>';
    el('cards').scrollTop = scroll;
    var tips = B.ranked().filter(function (r) { return r.due; });
    el('suggest-list').innerHTML = tips.map(tip).join('') || '<div class="empty">Nothing to suggest today.</div>';
    var ticked = list.filter(function (e) { return e.ticked; }).length;
    el('done').textContent = '\u2713 Done shopping' + (ticked ? ' (' + ticked + ')' : '');
  }

  function act(name, id) {
    var item = B.byId[id];
    if (name !== 'ask') { asking = null; }
    if (name === 'home') { location.hash = ''; return; }
    if (name === 'tick') { B.tick(id); }
    if (name === 'less') { B.change(id, -1); }
    if (name === 'more') { B.change(id, 1); }
    if (name === 'ask') { asking = id; }
    if (name === 'remove') { undoable(function () { B.remove(id); }, item.name + ' removed'); }
    if (name === 'accept') {
      App.addToBuy(id, function (clear) {
        undoable(function () { clear(); B.add(id); }, item.name + ' added');
        render();
      });
    }
    if (name === 'dismiss') { undoable(function () { B.dismiss(id); }, item.name + ' hidden until tomorrow'); }
    if (name === 'open') {
      App.picker.open('Add to the list', function (itemId) {
        App.addToBuy(itemId, function (clear) { clear(); B.add(itemId); App.picker.redraw(); });
      }, function (itemId) {
        var e = B.entry(itemId);
        return e ? App.amount(B.byId[itemId], e.qty) + ' on list' : '';
      });
    }
    if (name === 'done') {
      if (!B.list().some(function (e) { return e.ticked; })) {
        App.toast('First tap the pictures of what you bought');
      } else {
        var before = B.snapshot();
        var n = B.doneShopping();
        App.toast(n + (n === 1 ? ' item' : ' items') + ' put away', function () { B.restore(before); render(); });
      }
    }
    if (name === 'qr') { App.showQr(); }
    render();
  }

  App.onTap(el('tobuy'), act);
  App.screens.tobuy = render;
})();
