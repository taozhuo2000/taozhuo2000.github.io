'use strict';

(function () {
  /* 1. Interactive Tab Switchers (Benchmark & Ablation tables) */
  document.querySelectorAll('[data-pp-tabgroup]').forEach(function (group) {
    var buttons = Array.prototype.slice.call(group.querySelectorAll('.pp-tab-btn'));
    var panels = Array.prototype.slice.call(group.querySelectorAll('.pp-tab-panel'));

    function activate(targetId) {
      buttons.forEach(function (btn) {
        var active = btn.getAttribute('data-tab') === targetId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
        btn.setAttribute('tabindex', active ? '0' : '-1');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-panel') !== targetId;
      });
    }

    buttons.forEach(function (btn, index) {
      btn.addEventListener('click', function () {
        activate(btn.getAttribute('data-tab'));
      });
      btn.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          var dir = event.key === 'ArrowRight' ? 1 : -1;
          var next = buttons[(index + dir + buttons.length) % buttons.length];
          next.focus();
          activate(next.getAttribute('data-tab'));
        }
      });
    });
  });

  /* 2. Native Click-to-Zoom Figure Lightbox */
  var lightbox = document.getElementById('pp-lightbox');
  var lightboxImg = document.getElementById('pp-lightbox-img');
  var lightboxCaption = document.getElementById('pp-lightbox-caption');
  var lightboxClose = document.getElementById('pp-lightbox-close');

  if (lightbox && lightboxImg && typeof lightbox.showModal === 'function') {
    document.querySelectorAll('.pp-figure-zoom').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var img = trigger.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || '';
        var figure = trigger.closest('figure');
        var cap = figure ? figure.querySelector('figcaption') : null;
        if (lightboxCaption) {
          lightboxCaption.textContent = cap ? cap.textContent.trim() : (img.alt || '');
        }
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }

  /* 3. One-Click Copy BibTeX */
  document.querySelectorAll('.pp-copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var el = targetId ? document.getElementById(targetId) : null;
      if (!el) return;
      var text = el.textContent.trim();
      var defaultLabel = btn.getAttribute('data-label-default') || btn.textContent;
      var copiedLabel = btn.getAttribute('data-label-copied') || 'Copied!';

      function showCopied() {
        btn.classList.add('is-copied');
        var span = btn.querySelector('span');
        if (span) span.textContent = copiedLabel;
        window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (span) span.textContent = defaultLabel;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(function () {
          fallbackCopy(text, showCopied);
        });
      } else {
        fallbackCopy(text, showCopied);
      }
    });
  });

  function fallbackCopy(text, onDone) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (err) {
      /* ignore */
    }
    document.body.removeChild(area);
  }

  /* 4. Active Section Spy in Sticky Header */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.pp-nav a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var sections = navLinks
      .map(function (link) {
        var id = link.getAttribute('href').slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var activeId = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-current', link.getAttribute('href') === activeId);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }
}());
