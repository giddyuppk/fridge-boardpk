/* Cooking timers. They work on every screen and survive a page reload. */
(function () {
  'use strict';
  var KEY = 'fridgeBoard.timers';
  var el = App.el;
  var timers = [], audio = null, ringingSince = 0, lastBeep = 0;

  try { timers = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { timers = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(timers)); } catch (e) { /* kept in memory */ } }

  // Chrome only allows sound after a tap, so this is called from taps.
  function wakeSound() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { return; }
    if (!audio) { audio = new Ctx(); }
    if (audio.state === 'suspended') { audio.resume(); }
  }
  function beep() {
    if (!audio) { return; }
    [0, 0.25, 0.5].forEach(function (at) {
      var tone = audio.createOscillator(), volume = audio.createGain();
      tone.frequency.value = 880;
      volume.gain.value = 0.4;
      tone.connect(volume);
      volume.connect(audio.destination);
      tone.start(audio.currentTime + at);
      tone.stop(audio.currentTime + at + 0.15);
    });
  }

  function clock(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }
  function update() {
    var now = Date.now();
    var running = timers.filter(function (t) { return t.end > now; });
    var done = timers.filter(function (t) { return t.end <= now; });

    var chips = running.map(function (t) {
      return '<button type="button" class="chip" data-act="stop-timer" data-id="' + t.end +
        '" aria-label="Cancel timer">' + clock(t.end - now) + ' &times;</button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.running'), function (box) {
      if (box.innerHTML !== chips) { box.innerHTML = chips; }
    });

    var barShown = location.hash === '#recipes' || location.hash === '#reminders';
    el('timer-pill').hidden = !running.length || barShown;
    if (running.length) {
      el('timer-pill').textContent = 'Timer ' + clock(Math.min.apply(null, running.map(function (t) { return t.end; })) - now);
    }

    el('alarm').hidden = !done.length;
    if (!done.length) { ringingSince = 0; return; }
    el('alarm-text').textContent = done[0].minutes + ' minute timer is done';
    ringingSince = ringingSince || now;
    // Beeps for up to two minutes; the message stays until it is tapped.
    if (now - ringingSince < 120000 && now - lastBeep >= 1500) { lastBeep = now; beep(); }
  }

  function start(minutes) {
    wakeSound();
    var end = Date.now() + minutes * 60000;
    timers.push({ minutes: minutes, end: end });
    save();
    update();
  }

  el('alarm-stop').addEventListener('click', function () {
    timers = timers.filter(function (t) { return t.end > Date.now(); });
    save();
    update();
  });
  el('timer-pill').addEventListener('click', function () { location.hash = 'recipes'; });
  document.addEventListener('click', wakeSound);
  window.addEventListener('hashchange', update);
  setInterval(update, 500);

  App.timers = {
    start: start,
    cancel: function (end) {
      timers = timers.filter(function (t) { return String(t.end) !== end; });
      save();
      update();
    }
  };
})();
