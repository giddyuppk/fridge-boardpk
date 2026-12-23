/* Shows the shopping list as a QR code for the phone camera. Works without internet. */
(function () {
  'use strict';
  var B = window.Board, el = App.el;

  function text() {
    return 'To buy:\n' + B.list().filter(function (e) { return !e.ticked; }).map(function (e) {
      return '- ' + (e.label || B.byId[e.id].name) + ' ' + App.amount(B.byId[e.id], e.qty);
    }).join('\n');
  }

  App.showQr = function () {
    if (!B.list().some(function (e) { return !e.ticked; })) { App.toast('The list is empty'); return; }
    var picture = '';
    if (window.qrcode) {
      try {
        window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
        var code = window.qrcode(0, 'M');
        code.addData(text());
        code.make();
        picture = '<img alt="QR code of the list" src="' + code.createDataURL(6, 12) + '">';
      } catch (e) { picture = '<p>The list is too long for one code.</p>'; }
    } else {
      picture = '<p>The QR code file is not installed yet.</p>';
    }
    el('qr-picture').innerHTML = picture;
    el('qr-text').textContent = text();
    App.hide();
    el('qr').hidden = false;
  };
  el('qr-close').addEventListener('click', function () { el('qr').hidden = true; });
  window.addEventListener('hashchange', function () { el('qr').hidden = true; });
})();
