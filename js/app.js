/* Shared helpers: switching screens, pictures and the pop-up message. */
var App = (function () {
  'use strict';
  var screens = {}; // name -> function that redraws it
  var timer, undoAction;

  function el(id) { return document.getElementById(id); }
  function current() { return screens[location.hash.slice(1)] ? location.hash.slice(1) : 'home'; }
  function refresh() {
    var name = current();
    Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (s) { s.hidden = s.id !== name; });
    el('picker').hidden = true;
    screens[name]();
  }
  function picture(item) {
    return item.picture ? '<img src="assets/icons/' + item.id + '.png" alt="">' :
      '<span class="letter">' + item.name.charAt(0) + '</span>';
  }
  // The dish's photo if it has one, otherwise its main ingredient.
  function dishPicture(dish) {
    var key = window.photoOf(dish.name);
    return key ? '<img class="photo" src="assets/dishes/' + key + '.png" alt="">' :
      picture(window.Board.byId[dish.picture]);
  }
  function amount(item, qty) {
    if (item.unit === 'pcs') { return String(qty); }
    if (item.unit === 'bunch' || item.unit === 'packet') {
      return qty + ' ' + item.unit + (qty === 1 ? '' : item.unit === 'bunch' ? 'es' : 's');
    }
    if (item.unit === 'g' && qty >= 1000) { return qty / 1000 + ' kg'; }
    return qty + ' ' + item.unit;
  }
  // Calls handler(action, itemId) for taps on anything marked data-act inside root.
  function onTap(root, handler) {
    root.addEventListener('click', function (event) {
      var target = event.target.closest('[data-act]');
      if (target) { handler(target.getAttribute('data-act'), target.getAttribute('data-id')); }
    });
  }
  // Runs a change that can be taken back from the message at the bottom.
  function undoable(change, message) {
    var before = window.Board.snapshot();
    change();
    toast(message, function () { window.Board.restore(before); screens[current()](); });
  }
  function escape(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'];
  // 12-hour clock with a small AM or PM, as page code.
  function clock(d) {
    var h = d.getHours(), m = d.getMinutes();
    return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + '<small>' + (h < 12 ? 'AM' : 'PM') + '</small>';
  }
  function date(d) { return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function hide() { el('toast').style.display = 'none'; }
  function toast(text, undo, ms, label) {
    el('toast-text').textContent = text;
    undoAction = undo;
    el('undo').hidden = !undo;
    el('undo').textContent = label || 'Undo';
    el('toast').style.display = 'flex';
    clearTimeout(timer);
    timer = setTimeout(hide, ms || (undo ? 6000 : 2000));
  }

  window.addEventListener('hashchange', function () { hide(); refresh(); });
  window.addEventListener('load', function () {
    el('undo').addEventListener('click', function () { hide(); if (undoAction) { undoAction(); } });
    refresh();
    if (!window.Board.storageOk()) { toast('This browser is not saving. Changes will be lost.'); }
  });
  return { screens: screens, refresh: refresh, hide: hide, clock: clock, date: date, amount: amount, escape: escape, onTap: onTap, undoable: undoable, picture: picture, dishPicture: dishPicture, toast: toast, el: el };
})();
