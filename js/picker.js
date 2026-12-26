/* The picture grid for adding an item. Used by To buy, Fridge and Kitchen. */
(function () {
  'use strict';
  var B = window.Board, el = App.el;
  var SECTIONS = B.items.map(function (i) { return i.section; })
    .filter(function (name, n, all) { return all.indexOf(name) === n; });
  var section = 'Vegetables';
  var onPick, labelFor;

  function render() {
    el('tabs').innerHTML = SECTIONS.map(function (name) {
      return '<button type="button" data-act="section" data-id="' + name + '"' +
        (name === section ? ' class="on"' : '') + '>' + name + '</button>';
    }).join('');
    el('choices').innerHTML = B.items.filter(function (item) { return item.section === section; }).map(function (item) {
      var label = labelFor(item.id);
      return '<button type="button" data-act="pick" data-id="' + item.id + '" class="choice' + (label ? ' on' : '') + '">' +
        '<span class="thumb">' + App.picture(item) + '</span>' + item.name + '<small>' + label + '</small></button>';
    }).join('');
  }

  App.picker = {
    redraw: render,
    open: function (title, pick, label) {
      onPick = pick;
      labelFor = label;
      App.hide();
      el('picker-title').textContent = title;
      el('picker').hidden = false;
      render();
    }
  };
  App.onTap(el('picker'), function (name, id) {
    if (name === 'close') { App.refresh(); return; }
    if (name === 'section') { section = id; el('choices').scrollTop = 0; }
    if (name === 'pick') { onPick(id); }
    render();
  });
})();
