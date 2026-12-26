/* The microphone buttons: listens once, then does what was said. */
(function () {
  'use strict';
  var B = window.Board;
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var listening = null;

  function say(heard, result, undo) { App.toast('\u201c' + heard + '\u201d: ' + result, undo, 7000); }
  function change(heard, result, action) {
    var before = B.snapshot();
    action();
    App.refresh();
    say(heard, result, function () { B.restore(before); App.refresh(); });
  }

  function run(heard) {
    var c = window.parseCommand(heard, B.items);
    var item = c.id && B.byId[c.id];
    if (c.type === 'add') {
      App.addToBuy(c.id, function (clear) {
        change(heard, item.name + ' added to To buy', function () { clear(); B.add(c.id, c.qty); });
      });
    } else if (c.type === 'remove') {
      if (!item || !B.entry(c.id)) { say(heard, 'that is not on the list'); return; }
      change(heard, item.name + ' removed', function () { B.remove(c.id); });
    } else if (c.type === 'timer') {
      App.timers.start(c.minutes);
      say(heard, c.minutes + ' minute timer started');
    } else if (c.type === 'expiring') {
      var soon = B.stockIn('fridge').concat(B.stockIn('kitchen')).filter(function (l) { return l.useBy - B.today() <= 2; });
      say(heard, soon.length ? 'use soon: ' + soon.map(function (l) { return B.byId[l.id].name; }).join(', ') :
        'nothing is expiring');
    } else if (c.type === 'unknown-item') {
      App.toast('\u201c' + c.name + '\u201d is not in the item pictures', function () {
        change(heard, c.name + ' added as Misc', function () { B.addMisc(c.name); });
      }, 9000, 'Add as Misc');
    } else {
      say(heard, 'try \u201cadd milk\u201d');
    }
  }

  function listen() {
    if (!Recognition) { App.toast('This browser has no voice input'); return; }
    if (listening) { listening.abort(); return; }
    var r = new Recognition();
    var answered = false;
    r.lang = 'en-IN';
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = function (event) { answered = true; run(event.results[0][0].transcript); };
    r.onerror = function (event) {
      answered = true;
      if (event.error === 'aborted') { return; }
      App.toast({ 'not-allowed': 'Allow the microphone in Chrome to use voice',
        network: 'Voice needs an internet connection', 'no-speech': 'I did not hear anything' }[event.error] ||
        'Voice did not work, please tap instead', null, 5000);
    };
    r.onend = function () { listening = null; if (!answered) { App.toast('I did not hear anything'); } };
    listening = r;
    App.toast('Listening\u2026 say \u201cadd milk\u201d', null, 10000);
    r.start();
  }

  document.addEventListener('click', function (event) {
    if (event.target.closest('#mic, [data-act=mic]')) { listen(); }
  });
})();
