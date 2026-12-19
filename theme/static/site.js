// Theme switcher. The choice is kept on the device, and the first visit
// follows the system setting.
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.theme-toggle');
  function show() {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    buttons.forEach(function (button) {
      button.querySelector('.theme-label').textContent = next === 'dark' ? 'Dark' : 'Light';
      button.setAttribute('aria-label', 'Switch to the ' + next + ' theme');
    });
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      show();
    });
  });
  show();
})();

// Contents panel of the reader. On a wide screen the panel is a fixed
// sidebar. On a narrow screen it opens as a modal panel that closes from its
// close button, from the Escape key or by choosing a chapter.
(function () {
  var toc = document.getElementById('toc');
  if (!toc) return;
  var openBtn = document.querySelector('.toc-open');
  var closeBtn = toc.querySelector('.toc-close');
  var scroller = toc.querySelector('.toc-scroll');
  var narrow = window.matchMedia('(max-width: 999px)');

  function showCurrent() {
    var current = toc.querySelector('[aria-current="page"]');
    if (!current) return;
    var top = current.offsetTop - scroller.clientHeight / 2 + current.offsetHeight / 2;
    scroller.scrollTop = Math.max(0, top);
  }

  function setOpen(open) {
    document.documentElement.classList.toggle('toc-is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      toc.setAttribute('role', 'dialog');
      toc.setAttribute('aria-modal', 'true');
      showCurrent();
      closeBtn.focus();
    } else {
      toc.removeAttribute('role');
      toc.removeAttribute('aria-modal');
      openBtn.focus();
    }
  }

  openBtn.addEventListener('click', function () { setOpen(true); });
  closeBtn.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.documentElement.classList.contains('toc-is-open')) setOpen(false);
  });
  narrow.addEventListener('change', function () {
    if (!narrow.matches && document.documentElement.classList.contains('toc-is-open')) setOpen(false);
  });
  showCurrent();
})();
