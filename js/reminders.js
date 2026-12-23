/* The Reminders screen. To change the ready-made buttons, edit the list below. */
(function () {
  'use strict';
  var B = window.Board, el = App.el;
  var READY = ['Soak dal', 'Soak rice', 'Set curd', 'Thaw from freezer', 'Fill water',
    'Take medicines', 'Gas booking', 'Pay milk bill', 'Garbage out', 'Call the repair person'];
  var when = 0; // 0 = today, 1 = tomorrow

  function row(r) {
    var late = r.day < B.today();
    var day = r.day > B.today() ? 'Tomorrow' : late ? 'Still to do' : 'Today';
    var text = App.escape(r.text);
    return '<div class="todo' + (late ? ' late' : '') + '"><div><b>' + text + '</b><small>' + day +
      '</small></div><button type="button" data-act="done" data-id="' + r.key + '" aria-label="Done: ' +
      text + '">&#10003; Done</button></div>';
  }
  function render() {
    el('todos').innerHTML = B.reminders().map(row).join('') ||
      '<div class="empty">Nothing to remember. Tap a button to add one.</div>';
    el('daypick').innerHTML = ['Today', 'Tomorrow'].map(function (name, i) {
      return '<button type="button" data-act="when" data-id="' + i + '"' + (i === when ? ' class="on"' : '') +
        '>' + name + '</button>';
    }).join('');
    el('ready').innerHTML = READY.map(function (text, i) {
      return '<button type="button" data-act="remind" data-id="' + i + '">' + text + '</button>';
    }).join('');
  }

  App.screens.reminders = render;
  window.addEventListener('hashchange', function () { when = 0; });
  App.onTap(el('reminders'), function (name, id) {
    if (name === 'home') { location.hash = ''; return; }
    if (name === 'when') { when = +id; }
    if (name === 'remind') {
      var label = READY[+id] + (when ? ' tomorrow' : ' today');
      var before = B.snapshot();
      if (B.remind(READY[+id], B.today() + when)) {
        App.toast(label + ' added', function () { B.restore(before); render(); });
      } else { App.toast(label + ' is already there'); }
    }
    if (name === 'done') { App.undoable(function () { B.clearReminder(+id); }, 'Ticked off'); }
    if (name === 'timer') { App.timers.start(+id); return; }
    if (name === 'stop-timer') { App.timers.cancel(id); return; }
    render();
  });
})();
