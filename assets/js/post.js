'use strict';

/* Blog posts: enlarge paper figures in place, and mark the section being read in the contents list.
   Without this script a figure is a plain link to its full-size PNG and the contents list still works. */
(function () {
  /* 1. Figures. Small screens keep the plain link, because the browser's own image view can be pinched
     to zoom while a dialog there would be no larger than the figure in the text. */
  var figureLinks = document.querySelectorAll('.paper-figure__zoom');
  var wideScreen = window.matchMedia('(min-width: 761px)');

  if (figureLinks.length && typeof window.HTMLDialogElement === 'function') {
    var isChinese = document.documentElement.lang === 'zh';
    var dialog;
    var image;
    var caption;

    /* The dialog is only added to the page when a figure is opened for the first time. */
    var buildDialog = function () {
      dialog = document.createElement('dialog');
      dialog.className = 'figure-dialog';
      dialog.setAttribute('aria-labelledby', 'figure-dialog-caption');

      var closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'figure-dialog__close';
      closeButton.setAttribute('aria-label', isChinese ? '关闭' : 'Close');
      closeButton.textContent = '×';

      image = document.createElement('img');
      caption = document.createElement('p');
      caption.id = 'figure-dialog-caption';
      caption.className = 'figure-dialog__caption';

      closeButton.addEventListener('click', function () { dialog.close(); });
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog || event.target === image) dialog.close();
      });
      dialog.append(closeButton, image, caption);
      document.body.appendChild(dialog);
    };

    figureLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (!wideScreen.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (!dialog) buildDialog();

        var inline = link.querySelector('img');
        /* Start from the copy that is already loaded, then swap in the original once it arrives. */
        image.src = inline.currentSrc || inline.src;
        image.alt = inline.alt;
        /* The final size, set from the original's own, so that nothing moves when it arrives. The margins
           subtracted are those of .figure-dialog in the stylesheet. */
        var width = Number(inline.getAttribute('width'));
        var height = Number(inline.getAttribute('height'));
        image.style.width = 'min(' + width + 'px, 96vw - 52px, (94vh - 130px) * ' + (width / height).toFixed(4) + ')';
        caption.textContent = link.parentNode.querySelector('figcaption').textContent.trim();
        dialog.showModal();

        var original = new Image();
        original.onload = function () {
          if (dialog.open && image.alt === inline.alt) image.src = original.src;
        };
        original.src = link.href;
      });
    });
  }

  /* 2. Contents list: the current section is the last heading that has passed under the site header. */
  var links = Array.prototype.slice.call(document.querySelectorAll('.page-contents a'));
  var headings = links.map(function (link) {
    return document.getElementById(decodeURIComponent(link.hash.slice(1)));
  });

  if (links.length && headings.every(Boolean)) {
    var scheduled = false;
    var markCurrent = function () {
      scheduled = false;
      var current = -1;
      headings.forEach(function (heading, index) {
        if (heading.getBoundingClientRect().top <= 120) current = index;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = headings.length - 1;
      }
      links.forEach(function (link, index) {
        if (index === current) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };
    var schedule = function () {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(markCurrent);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    markCurrent();
  }
}());
