/* In an ordinary Chrome tab the address bar takes up space, so the first tap makes the board
   full screen. Chrome only allows this from a tap. Laptops (no touch) are left alone. */
(function () {
  'use strict';
  var page = document.documentElement;
  var enter = page.requestFullscreen || page.webkitRequestFullscreen;
  if (!enter || !('ontouchstart' in window)) { return; }
  document.addEventListener('click', function () {
    if (document.fullscreenElement || document.webkitFullscreenElement) { return; }
    var asked = enter.call(page);
    if (asked && asked.catch) { asked.catch(function () {}); }  // refused: stay as we are
  }, true);
})();
