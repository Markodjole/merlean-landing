(function () {
  'use strict';

  // Integration tabs
  var tabList = document.querySelector('.tab-list');
  if (tabList) {
    var tabs = tabList.querySelectorAll('.tab-btn');
    var panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = 'panel-' + tab.getAttribute('data-tab');

        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        panels.forEach(function (panel) {
          panel.classList.remove('active');
          if (panel.id === targetId) {
            panel.classList.add('active');
          }
        });
      });
    });
  }
})();
