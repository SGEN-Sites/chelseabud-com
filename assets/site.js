/* Chelsea Bud "Seven Leaves": age gate, header, mega menu, drawer, open-now, reveals, leaf assembly, parallax,
   rails, show-more, hero film, footer light. No dependencies. */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  root.classList.add('js');
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------- age gate ---------- */
  var GATE_KEY = 'chelseabud-preview-21';
  var gate = $('.gate');
  if (gate) {
    var ok = false;
    try { ok = localStorage.getItem(GATE_KEY) === 'yes'; } catch (e) {}
    if (!ok) {
      gate.classList.add('is-on'); root.classList.add('gate-lock');
      var yes = $('[data-gate="yes"]', gate);
      setTimeout(function () { if (yes) yes.focus(); }, 60);
    }
    gate.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gate]');
      if (!b) return;
      if (b.getAttribute('data-gate') === 'yes') {
        try { localStorage.setItem(GATE_KEY, 'yes'); } catch (e2) {}
        gate.classList.remove('is-on'); root.classList.remove('gate-lock');
        startFilm();
      } else { gate.classList.add('is-denied'); }
    });
  }
  var gateOpen = function () { return gate && gate.classList.contains('is-on'); };

  /* ---------- open now (store hours, America/New_York) ---------- */
  var HOURS = { 0: [8, 22], 1: [8, 22], 2: [8, 22], 3: [8, 22], 4: [8, 23], 5: [8, 23], 6: [8, 23] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function nowNY() {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
      return { day: wd, h: (+o.hour % 24) + (+o.minute) / 60 };
    } catch (e) { var n = new Date(); return { day: n.getDay(), h: n.getHours() + n.getMinutes() / 60 }; }
  }
  function fmt(h) { var ap = h >= 12 && h < 24 ? 'PM' : 'AM'; var hh = h % 12 === 0 ? 12 : h % 12; return hh + ' ' + ap; }
  (function () {
    var t = nowNY(), r = HOURS[t.day], open = t.h >= r[0] && t.h < r[1];
    var label = open ? 'Open now until ' + fmt(r[1]) : (t.h < r[0] ? 'Opens today at ' + fmt(r[0]) : 'Opens tomorrow at ' + fmt(HOURS[(t.day + 1) % 7][0]));
    $$('[data-open]').forEach(function (el) {
      var txt = $('[data-open-text]', el) || el;
      txt.textContent = el.hasAttribute('data-open-short') ? (open ? 'Open now' : 'Closed now') : label;
      el.classList.toggle('is-open', open);
    });
    $$('.hours tr[data-day]').forEach(function (tr) { tr.classList.toggle('is-today', +tr.getAttribute('data-day') === t.day); });
  })();

  /* ---------- header: scrolled state, progress, hide on scroll down ---------- */
  var hdr = $('.hdr'), lastY = w.scrollY, ticking = false;
  function onScroll() {
    var y = w.scrollY;
    if (hdr) {
      hdr.classList.toggle('is-scrolled', y > 40);
      var drawerOpen = $('.drawer.is-open'), megaOpen = $('.mega.is-open');
      if (!drawerOpen && !megaOpen) hdr.classList.toggle('is-hidden', y > 520 && y > lastY + 4);
      if (y < lastY - 4) hdr.classList.remove('is-hidden');
      var max = root.scrollHeight - w.innerHeight;
      hdr.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : 1);
    }
    lastY = y;
    leafStep(); parStep();
    ticking = false;
  }
  w.addEventListener('scroll', function () { if (!ticking) { ticking = true; w.requestAnimationFrame(onScroll); } }, { passive: true });
  w.addEventListener('resize', function () { w.requestAnimationFrame(onScroll); });

  /* ---------- mega menus: one open at a time ----------
     Hover opens after a short pause (90 ms, or 180 ms while another panel is open), so a pointer passing over the row,
     or crossing a neighbour on its way into a wide panel, opens nothing. The click that follows a hover keeps the panel
     open and a second click closes it; keyboard Enter toggles. A closed panel is inert at once, so while it fades it
     takes no focus and no pointer. Escape returns focus to the button only when focus was in that menu. */
  var megaSets = [], canHover = w.matchMedia('(hover: hover)');
  var anyMegaOpen = function () { return !!$('.mega.is-open'); };
  $$('[data-mega]').forEach(function (btn) {
    var panel = d.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    var wrap = btn.parentNode, openT, closeT, byHover = false;
    function set(open, hover) {
      clearTimeout(openT); clearTimeout(closeT);
      if (open) megaSets.forEach(function (f) { if (f !== set) f(false); });
      byHover = !!(open && hover);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false'); panel.classList.toggle('is-open', open);
      panel.inert = !open;
    }
    panel.inert = true;
    megaSets.push(set);
    btn.addEventListener('click', function (e) {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen && byHover && e.detail > 0) { byHover = false; return; }
      set(!isOpen);
    });
    wrap.addEventListener('mouseenter', function () {
      clearTimeout(closeT);
      if (!canHover.matches || btn.getAttribute('aria-expanded') === 'true') return;
      clearTimeout(openT);
      openT = setTimeout(function () { set(true, true); }, anyMegaOpen() ? 180 : 90);
    });
    wrap.addEventListener('mouseleave', function () {
      clearTimeout(openT);
      if (canHover.matches && btn.getAttribute('aria-expanded') === 'true') closeT = setTimeout(function () { set(false); }, 260);
    });
    wrap.addEventListener('focusout', function (e) { if (e.relatedTarget && !wrap.contains(e.relatedTarget)) set(false); });
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !panel.classList.contains('is-open')) return;
      var inside = wrap.contains(d.activeElement);
      set(false); if (inside) btn.focus();
    });
    d.addEventListener('click', function (e) { if (!wrap.contains(e.target)) set(false); });
  });

  /* ---------- footer place list: folded on phones, open everywhere else and without script ---------- */
  if (w.matchMedia('(max-width: 37.5rem)').matches) $$('[data-fold-phone]').forEach(function (el) { el.removeAttribute('open'); });

  /* ---------- drawer ---------- */
  var toggle = $('.hdr__toggle'), drawer = $('.drawer');
  if (toggle && drawer) {
    var setD = function (open, quiet) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open); drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      root.classList.toggle('gate-lock', open || gateOpen());
      if (open) { var c = $('.drawer__close', drawer); if (c) c.focus(); } else if (!quiet) toggle.focus();
    };
    toggle.addEventListener('click', function () { setD(true); });
    $$('[data-drawer-close]', drawer).forEach(function (b) { b.addEventListener('click', function () { setD(false); }); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setD(false); });
  }

  /* ---------- back/forward cache: a restored page comes back with every menu closed ---------- */
  w.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    megaSets.forEach(function (f) { f(false); });
    if (toggle && drawer && drawer.classList.contains('is-open')) setD(false, true);
    $$('.drawer__grp[open]').forEach(function (g) { g.open = false; });
  });

  /* ---------- reveals: IntersectionObserver with a fail-safe; nothing stays hidden ---------- */
  var rvs = $$('.rv');
  if (reduce || !('IntersectionObserver' in w)) { root.classList.add('rv-done'); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    rvs.forEach(function (el) { io.observe(el); });
    setTimeout(function () { root.classList.add('rv-done'); }, 3500);
  }

  /* ---------- seven leaves assemble with scroll (--p 0..1); stays assembled without motion ---------- */
  var leafArt = $$('[data-assemble]');
  function leafStep() {
    if (reduce) return;
    leafArt.forEach(function (el) {
      var r = el.getBoundingClientRect(), vh = w.innerHeight;
      var p = (vh - r.top) / (vh * 0.75 + r.height * 0.35);
      p = Math.max(0, Math.min(1, p));
      p = 1 - Math.pow(1 - p, 3);
      el.style.setProperty('--p', p.toFixed(3));
    });
  }
  /* ---------- parallax by translate only ---------- */
  var pars = $$('[data-par]');
  function parStep() {
    if (reduce) return;
    pars.forEach(function (el) {
      var host = el.closest('section') || el.parentNode, r = host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > w.innerHeight + 200) return;
      var k = parseFloat(el.getAttribute('data-par')) || 0.15;
      var off = (r.top + r.height / 2 - w.innerHeight / 2) * -k;
      el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0)';
    });
  }
  onScroll();

  /* ---------- rails ---------- */
  $$('[data-rail]').forEach(function (rail) {
    var track = $('.rail__track', rail);
    $$('[data-dir]', rail).forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = +b.getAttribute('data-dir');
        track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  });

  /* ---------- show more in product grids ---------- */
  $$('[data-more]').forEach(function (btn) {
    var grid = d.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var hidden = $$('li[hidden]', grid), n = +btn.getAttribute('data-more') || 24;
      hidden.slice(0, n).forEach(function (li) { li.hidden = false; });
      if (hidden.length <= n) btn.closest('.more').remove();
    });
  });

  /* ---------- hero film: start after load, desktop or phone file, only when visible ---------- */
  var filmStarted = false;
  function startFilm() {
    if (filmStarted || reduce || gateOpen()) return;
    var v = $('video[data-film]');
    if (!v) return;
    var conn = navigator.connection;
    if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;
    filmStarted = true;
    var phone = w.matchMedia('(max-width: 760px)').matches;
    var src = v.getAttribute(phone ? 'data-phone' : 'data-desktop');
    if (!src) return;
    v.src = src;
    v.addEventListener('playing', function () { v.classList.add('is-playing'); }, { once: true });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    if ('IntersectionObserver' in w) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause(); }); }).observe(v);
    }
  }
  if (d.readyState === 'complete') setTimeout(startFilm, 300); else w.addEventListener('load', function () { setTimeout(startFilm, 300); });

  /* ---------- footer light pauses off screen ---------- */
  var word = $('.ftr__word');
  if (word && 'IntersectionObserver' in w) {
    word.classList.add('is-paused');
    new IntersectionObserver(function (es) { es.forEach(function (e) { word.classList.toggle('is-paused', !e.isIntersecting); }); }).observe(word);
  }
})();
