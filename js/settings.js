/* Backup, restore and starting with empty lists. */
(function () {
  'use strict';
  var B = window.Board, el = App.el;
  var sure = false; // "Start fresh" needs a second tap

  function show(open) {
    sure = false;
    el('fresh').textContent = 'Start fresh (empty all lists)';
    el('settings').hidden = !open;
  }
  function two(n) { return (n < 10 ? '0' : '') + n; }

  el('gear').addEventListener('click', function () { show(true); });
  el('settings-close').addEventListener('click', function () { show(false); });
  el('backup').addEventListener('click', function () {
    var d = new Date();
    var link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([B.snapshot()], { type: 'application/json' }));
    link.download = 'fridge-board-' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + '.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    show(false);
    App.toast('Backup saved in Downloads', null, 5000);
  });
  el('restore-file').addEventListener('change', function () {
    var file = el('restore-file').files[0];
    if (!file) { return; }
    var reader = new FileReader();
    reader.onload = function () {
      var before = B.snapshot();
      var ok = B.importData(reader.result);
      el('restore-file').value = '';
      show(false);
      App.refresh();
      if (ok) { App.toast('Backup restored', function () { B.restore(before); App.refresh(); }); }
      else { App.toast('That file is not a board backup', null, 5000); }
    };
    reader.readAsText(file);
  });
  el('fresh').addEventListener('click', function () {
    if (!sure) { sure = true; el('fresh').textContent = 'Tap again to empty everything'; return; }
    var before = B.snapshot();
    B.startFresh();
    show(false);
    App.refresh();
    App.toast('All lists are empty', function () { B.restore(before); App.refresh(); }, 15000);
  });
  window.addEventListener('hashchange', function () { show(false); });
})();
