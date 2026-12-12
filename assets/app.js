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
    '.gallery-head, .shot, .family, .story-grid > *, .visit-text, .map'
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
    var note = figure.querySelector('figcaption em');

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

  /* ---- GSAP animations (only when available and reduced motion not preferred) ---- */

  function initGSAP() {
    if (reduceMotion) return;
    if (typeof gsap === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Hero text reveal on page load
    var heroText = document.querySelector('.hero-text');
    if (heroText) {
      var kicker = heroText.querySelector('.kicker');
      var heading = heroText.querySelector('h1');
      var intro = heroText.querySelector('.intro');
      var status = heroText.querySelector('.status');

      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (kicker) {
        kicker.style.opacity = '0';
        kicker.style.transform = 'translateY(12px)';
        tl.fromTo(kicker, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, 0.2);
      }
      if (heading) {
        heading.style.opacity = '0';
        heading.style.transform = 'translateY(18px)';
        tl.fromTo(heading, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0.35);
      }
      if (intro) {
        intro.style.opacity = '0';
        intro.style.transform = 'translateY(16px)';
        tl.fromTo(intro, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 0.55);
      }
      if (status) {
        status.style.opacity = '0';
        status.style.transform = 'translateY(10px)';
        tl.fromTo(status, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, 0.75);
      }
    }

    // Hero image gentle float
    var heroImg = document.querySelector('.hero-shot img');
    if (heroImg) {
      gsap.to(heroImg, {
        y: -8,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    // Subtle parallax on hero image on scroll
    if (window.innerWidth > 760) {
      gsap.to('.hero-shot img', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  }

  // Initialize GSAP after it loads
  if (typeof gsap !== 'undefined') {
    initGSAP();
  } else {
    var checkGSAP = setInterval(function () {
      if (typeof gsap !== 'undefined') {
        clearInterval(checkGSAP);
        initGSAP();
      }
    }, 200);
    // Give up after 10 seconds
    setTimeout(function () { clearInterval(checkGSAP); }, 10000);
  }

  /* ---- Flour-dust particles orbiting the mouse ---- */

  function initParticles() {
    if (reduceMotion) return;
    var canvas = document.getElementById('particles');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var hero = document.querySelector('.hero-grid');
    if (!hero) return;

    var particles = [];
    var PARTICLE_COUNT = 30;
    var animFrame;

    // Mouse position (relative to hero canvas)
    var mouseX = -200;
    var mouseY = -200;
    var mouseActive = false;
    var lastMouseMove = Date.now();

    // Track mouse over hero
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      mouseActive = true;
      lastMouseMove = Date.now();
    });

    hero.addEventListener('mouseleave', function () {
      mouseActive = false;
    });

    function resize() {
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }

    function createParticle() {
      var angle = Math.random() * Math.PI * 2;
      var dist = Math.random() * 60 + 20; // start in a ring around where mouse will be
      return {
        x: mouseX,
        y: mouseY,
        baseX: mouseX,
        baseY: mouseY,
        angle: angle,
        dist: dist,
        size: Math.random() * 2 + 0.8,
        orbitSpeed: (Math.random() - 0.5) * 0.008,
        driftX: (Math.random() - 0.5) * 0.3,
        driftY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.3 + 0.05,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.03 + 0.01,
        // How quickly the particle follows the mouse (0-1)
        ease: Math.random() * 0.04 + 0.01,
        // How far particles spread from the cursor
        spread: Math.random() * 80 + 30
      };
    }

    function init() {
      resize();
      particles = [];
      for (var i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle());
      }
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      var now = Date.now();
      var timeSinceMove = now - lastMouseMove;

      // Fade out particles 1.5s after mouse leaves
      var mouseOpacity = 1;
      if (!mouseActive && timeSinceMove > 1500) {
        mouseOpacity = Math.max(0, 1 - (timeSinceMove - 1500) / 2000);
      }

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];

        // Slowly orbit the mouse
        p.angle += p.orbitSpeed;

        // Target position in orbit around mouse
        var targetX = mouseX + Math.cos(p.angle) * p.spread;
        var targetY = mouseY + Math.sin(p.angle) * p.spread;

        // Gentle drift from target (creates organic feel)
        p.baseX += p.driftX;
        p.baseY += p.driftY;

        // When far from target, drift back toward it
        var dxTarget = targetX - p.baseX;
        var dyTarget = targetY - p.baseY;
        p.baseX += dxTarget * p.ease;
        p.baseY += dyTarget * p.ease;

        // Pulse
        p.pulse += p.pulseSpeed;

        // Current opacity (with pulsing + mouse fade)
        var currentOpacity = p.opacity + Math.sin(p.pulse) * 0.1;
        currentOpacity = Math.max(0.02, Math.min(0.35, currentOpacity)) * mouseOpacity;

        // Draw
        ctx.beginPath();
        ctx.arc(p.baseX, p.baseY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(178, 80, 42, ' + currentOpacity + ')';
        ctx.fill();
      }

      animFrame = requestAnimationFrame(draw);
    }

    // Pause when hero is not visible
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!animFrame) draw();
        } else {
          if (animFrame) {
            cancelAnimationFrame(animFrame);
            animFrame = null;
          }
        }
      });
    }, { threshold: 0.01 });

    observer.observe(hero);
    init();

    // Resize handler
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize();
      }, 200);
    });
  }

  initParticles();
})();
