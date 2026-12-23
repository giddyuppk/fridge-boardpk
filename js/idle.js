/* What the screen does when nobody is touching it:
     2 minutes   back to the home screen (Recipes stays open, someone may be cooking)
     30 minutes  dark wallpaper with a large clock
     11 pm - 6 am  fully black after 2 minutes; only a touch wakes it
   A finished timer still shows over all of these. Also saves the page for use without internet. */
(function () {
  'use strict';
  var MINUTE = 60000;
  var HOME_AFTER = 2 * MINUTE, CLOCK_AFTER = 30 * MINUTE, BLACK_AFTER = 2 * MINUTE;
  var BLACK_FROM = 23, BLACK_UNTIL = 6; // hours, 24-hour clock
  var el = App.el, saver = el('saver');
  var last = Date.now(), minute = null;

  // 'awake', 'clock' or 'black'
  function mode(idle, hour) {
    var night = hour >= BLACK_FROM || hour < BLACK_UNTIL;
    if (night && idle >= BLACK_AFTER) { return 'black'; }
    return idle >= CLOCK_AFTER ? 'clock' : 'awake';
  }

  function update() {
    var idle = Date.now() - last;
    var now = new Date();
    if (idle >= HOME_AFTER && location.hash && location.hash !== '#recipes') { location.hash = ''; }
    var state = el('alarm').hidden ? mode(idle, now.getHours()) : 'awake';
    saver.hidden = state === 'awake';
    saver.className = state;
    if (state === 'clock') {
      el('saver-clock').innerHTML = App.clock(now);
      el('saver-date').textContent = App.date(now);
      // Shifts a little every minute so the figures do not burn into the screen.
      if (now.getMinutes() !== minute) {
        minute = now.getMinutes();
        el('saver-face').style.transform = 'translate(' + Math.round(Math.random() * 60 - 30) + 'px,' +
          Math.round(Math.random() * 60 - 30) + 'px)';
      }
    }
  }
  function touched(event) {
    // A touch on the sleeping screen is handled below, so it cannot press what is underneath.
    if (!saver.contains(event.target)) { last = Date.now(); }
  }

  document.addEventListener('touchstart', touched);
  document.addEventListener('mousedown', touched);
  document.addEventListener('scroll', touched, true);
  // The tap that wakes the screen does nothing else.
  saver.addEventListener('click', function (event) {
    event.stopPropagation();
    last = Date.now();
    saver.hidden = true;
  });
  setInterval(update, 1000);
  App.idle = {
    mode: mode,
    // For trying it out: behave as if untouched for this many minutes.
    pretend: function (minutes) { last = Date.now() - minutes * MINUTE; update(); }
  };

  // Only on the hosted (https) copy, so changes show at once while developing.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.search === '?offline')) {
    navigator.serviceWorker.register('sw.js');
  }
})();
