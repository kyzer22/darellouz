// Small bits of interaction for the Darellouz site.

(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- mobile menu ---- */

  var toggle = document.querySelector('.burger');
  var menu = document.getElementById('menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- footer year ---- */

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---- header shadow when the page moves ---- */

  var top = document.querySelector('.top');
  if (top) {
    var onScroll = function () {
      top.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- photos fade in as they come into view ---- */

  var revealables = document.querySelectorAll(
    '.gallery-head, .shot, .story-grid > *, .visit-text, .map'
  );

  if (revealables.length && 'IntersectionObserver' in window && !reduceMotion) {
    root.classList.add('js-reveal');

    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            reveal.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    var delayIndex = 0;
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add('reveal');
      // Staggered delays using cumulative increments instead of modulo
      el.style.transitionDelay = delayIndex * 60 + 'ms';
      delayIndex++;
      reveal.observe(el);
    });
  }

  /* ---- hover name on each photo, and a larger look on click ---- */

  var shots = Array.prototype.slice.call(document.querySelectorAll('.gallery-grid .shot'));
  if (!shots.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo');
  box.hidden = true;
  box.setAttribute('aria-live', 'polite');
  box.innerHTML =
    '<button type="button" class="lightbox-btn lightbox-close">Close</button>' +
    '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous photo">&#8592;</button>' +
    '<button type="button" class="lightbox-btn lightbox-next" aria-label="Next photo">&#8594;</button>' +
    '<figure class="lightbox-frame">' +
    '<img alt="" />' +
    '<figcaption><span></span><em></em></figcaption>' +
    '</figure>';
  document.body.appendChild(box);

  var boxImg = box.querySelector('img');
  var boxName = box.querySelector('figcaption span');
  var boxNote = box.querySelector('figcaption em');
  var closeBtn = box.querySelector('.lightbox-close');
  var prevBtn = box.querySelector('.lightbox-prev');
  var nextBtn = box.querySelector('.lightbox-next');
  var current = 0;
  var lastFocus = null;

  function show(index) {
    current = (index + shots.length) % shots.length;
    var figure = shots[current];
    var img = figure.querySelector('img');
    var name = figure.querySelector('figcaption span');
    var note = figure.querySelector('figcaption p');

    boxImg.src = img.getAttribute('src');
    boxImg.alt = img.getAttribute('alt') || '';
    boxName.textContent = name ? name.textContent : '';
    boxNote.textContent = note ? note.textContent : '';

    if (box.hidden) {
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.classList.add('has-lightbox');
      window.requestAnimationFrame(function () {
        box.classList.add('is-open');
      });
      closeBtn.focus();
    }
  }

  function hide() {
    box.classList.remove('is-open');
    document.body.classList.remove('has-lightbox');
    var finish = function () {
      box.hidden = true;
      box.removeEventListener('transitionend', finish);
    };
    if (reduceMotion) finish();
    else box.addEventListener('transitionend', finish);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  shots.forEach(function (figure, index) {
    figure.addEventListener('click', function () {
      show(index);
    });
    figure.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        show(index);
      }
    });
  });

  closeBtn.addEventListener('click', hide);
  prevBtn.addEventListener('click', function () {
    show(current - 1);
  });
  nextBtn.addEventListener('click', function () {
    show(current + 1);
  });
  box.addEventListener('click', function (event) {
    if (event.target === box) hide();
  });

  document.addEventListener('keydown', function (event) {
    if (box.hidden) return;
    if (event.key === 'Escape') hide();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

})();
