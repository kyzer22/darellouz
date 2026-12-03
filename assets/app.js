// Small bits of interaction for the Darellouz landing page.

(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Panels ship with a drawn illustration. When a real photo loads, it takes
  // over the panel; if the file is missing we quietly keep the illustration.
  document.querySelectorAll('.art-photo').forEach(function (img) {
    var panel = img.closest('.art-panel');
    if (!panel) return;

    var showPhoto = function () { panel.classList.add('has-photo'); };

    if (img.complete && img.naturalWidth > 0) {
      showPhoto();
    } else {
      img.addEventListener('load', showPhoto);
    }

    img.addEventListener('error', function () { img.remove(); });
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
