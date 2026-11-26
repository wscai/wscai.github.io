(function () {
  'use strict';

  var nav = document.getElementById('site-nav');
  var toggle = document.querySelector('.nav-toggle');

  // ---- Mobile nav toggle ----
  if (nav && toggle) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) setOpen(false);
    });
  }

  // ---- Collapsible lists (News): fold items beyond data-visible ----
  document.querySelectorAll('[data-collapsible]').forEach(function (list) {
    var visible = parseInt(list.getAttribute('data-visible'), 10) || 6;
    var items = Array.prototype.filter.call(list.children, function (el) {
      return el.tagName === 'LI';
    });
    if (items.length <= visible) return;

    var hiddenCount = items.length - visible;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'show-more';

    var render = function (expanded) {
      items.forEach(function (li, i) {
        if (i >= visible) li.classList.toggle('is-hidden', !expanded);
      });
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      btn.textContent = expanded ? 'Show less' : 'Show more (' + hiddenCount + ')';
    };

    btn.addEventListener('click', function () {
      render(btn.getAttribute('aria-expanded') !== 'true');
    });
    list.insertAdjacentElement('afterend', btn);
    render(false);
  });

  // ---- Back-to-top button ----
  var topBtn = document.querySelector('.back-to-top');
  if (topBtn) {
    var onScroll = function () {
      topBtn.classList.toggle('visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    onScroll();
  }

  // ---- Highlight the nav link of the section in view ----
  if (nav && 'IntersectionObserver' in window) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(links).forEach(function (id) {
          links[id].classList.toggle('active', id === entry.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(links).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // ---- Footer: current year + last-modified date ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var updatedEl = document.getElementById('last-updated');
  var modified = new Date(document.lastModified);
  if (updatedEl && !isNaN(modified)) {
    updatedEl.textContent = modified.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
})();
