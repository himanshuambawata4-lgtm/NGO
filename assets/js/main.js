/* =====================================================================
   Samriddhi – A Learning Foundation | site behaviour
   Plain JavaScript, no libraries. Loaded with "defer".
   Motion is kept to a short fade as sections appear, and the FAQ.
   ===================================================================== */
(function () {
  'use strict';
  var d = document, root = d.documentElement, w = window;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  w.__rv = 1;

  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var raf = w.requestAnimationFrame.bind(w);

  /* ---------- Opened straight from disk (file://)? make folder links work ---------- */
  function fixLocal(scope) {
    if (location.protocol !== 'file:') return;
    $$('a[href]', scope).forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(https?:|mailto:|tel:|#|javascript:)/.test(h)) return;
      var parts = h.split('#');
      if (parts[0] === '' ) return;
      if (/\/$/.test(parts[0]) || parts[0] === '.' || parts[0] === '..') {
        parts[0] = parts[0].replace(/\/?$/, '/') + 'index.html';
        a.setAttribute('href', parts.join('#'));
      }
    });
  }
  fixLocal();

  /* ---------- Header shadow and back-to-top ---------- */
  var ticking = false, toTop = $('.to-top');
  function onScroll() {
    var y = w.scrollY;
    root.classList.toggle('scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 900);
    ticking = false;
  }
  w.addEventListener('scroll', function () { if (!ticking) { ticking = true; raf(onScroll); } }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { w.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.nav-toggle'), nav = $('#primary-nav'), hdr = $('.site-header');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.style.top = Math.max(0, hdr.getBoundingClientRect().bottom) + 'px';
      var open = root.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('nav-open')) { toggle.click(); toggle.focus(); }
    });
  }
  $$('.sub-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement, open = !li.classList.contains('sub-open');
      $$('.has-sub.sub-open').forEach(function (o) {
        if (o !== li) { o.classList.remove('sub-open'); $('.sub-toggle', o).setAttribute('aria-expanded', 'false'); }
      });
      li.classList.toggle('sub-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  d.addEventListener('click', function (e) {
    if (!e.target.closest('.has-sub')) $$('.has-sub.sub-open').forEach(function (o) {
      o.classList.remove('sub-open'); $('.sub-toggle', o).setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Gentle reveal: blocks fade in once as they reach the screen ---------- */
  var revealSel = ['.section-head', '.label-col > *', '.split > *', '.grid > *', '.index', '.steps', '.faq-layout > *',
    '.founder-card > *', '.finder', '.carousel', '.inline-cta', '.table-wrap', '.mv', '.ruled', '.social-big', '.photo',
    '.cb-grid > *', '.e404'].join(',');
  var revealEls = $$(revealSel).filter(function (el) {
    return !el.closest('.hero, .page-hero, .site-footer, .site-header, .prose');
  }).filter(function (el, i, all) {
    for (var p = el.parentElement; p; p = p.parentElement) if (all.indexOf(p) > -1) return false;
    return true;
  });
  revealEls.forEach(function (el) {
    el.classList.add('rv');
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('rv'); });
    el.style.setProperty('--i', Math.min(sibs.indexOf(el), 3));
  });
  if ('IntersectionObserver' in w && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    root.classList.add('rv-done');
  }

  /* ---------- FAQ: smooth open / close ---------- */
  $$('.faq details').forEach(function (det) {
    var sum = $('summary', det), body = $('.faq-a', det);
    if (!sum || !body || reduce) return;
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (det.open) {
        var h = body.offsetHeight;
        body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 280, easing: 'ease-in' })
          .onfinish = function () { det.open = false; };
      } else {
        det.open = true;
        var h2 = body.offsetHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: h2 + 'px', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.22,.8,.24,1)' });
      }
    });
  });

  /* ---------- Click-to-load embeds (Facebook videos, Google Maps) ---------- */
  $$('[data-embed]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = btn.getAttribute('data-embed');
      f.title = btn.getAttribute('data-title') || 'Embedded content';
      f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      var cls = btn.getAttribute('data-wrap') || 'video-wrap';
      if (btn.parentElement.classList.contains(cls)) { btn.replaceWith(f); return; }
      var wrap = d.createElement('div');
      wrap.className = cls;
      wrap.appendChild(f);
      btn.replaceWith(wrap);
    });
  });

  /* ---------- Carousel: arrows + drag to scroll ---------- */
  $$('.carousel').forEach(function (c) {
    var track = $('.car-track', c);
    if (!track) return;
    var step = function () { var first = track.children[0]; return first ? first.getBoundingClientRect().width + 22 : 300; };
    var prev = $('.prev', c), next = $('.next', c);
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    var down = false, sx = 0, sl = 0, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; sx = e.clientX; sl = track.scrollLeft;
    });
    w.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 5) { moved = true; track.classList.add('dragging'); }
      track.scrollLeft = sl - dx;
    });
    w.addEventListener('pointerup', function () { down = false; track.classList.remove('dragging'); });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ---------- Programme filter ---------- */
  $$('[data-filter-group]').forEach(function (group) {
    var target = $(group.getAttribute('data-filter-group'));
    $$('button', group).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', group).forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        var f = b.getAttribute('data-filter');
        Array.prototype.forEach.call(target.children, function (card, i) {
          var show = f === 'all' || (card.getAttribute('data-tags') || '').indexOf(f) > -1;
          card.classList.toggle('is-hidden', !show);
          if (show && !reduce) { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); }
        });
      });
    });
  });

  /* ---------- Support finder ---------- */
  var finder = $('#finder');
  if (finder) {
    var data = JSON.parse($('#finder-data').textContent);
    var out = $('.finder-result', finder), base = root.getAttribute('data-root') || '';
    var byAge = { early: ['early-intervention', 'speech-therapy', 'parent-guidance'], school: ['special-education', 'occupational-therapy'],
      teen: ['special-education', 'life-skills', 'vocational-training', 'nios-obe'], adult: ['vocational-training', 'life-skills'] };
    var byNeed = { speech: ['speech-therapy'], learning: ['special-education', 'nios-obe'], attention: ['special-education', 'parent-guidance'],
      motor: ['occupational-therapy'], daily: ['life-skills', 'occupational-therapy'], social: ['special-education', 'speech-therapy'],
      work: ['vocational-training'], unsure: ['parent-guidance'] };
    var link = function (slug) {
      var u = base + 'programmes/' + slug + '/';
      return location.protocol === 'file:' ? u + 'index.html' : u;
    };
    var render = function () {
      var age = (finder.querySelector('input[name=age]:checked') || {}).value;
      var needs = $$('input[name=need]:checked', finder).map(function (i) { return i.value; });
      if (!age && !needs.length) return;
      var score = {};
      (byAge[age] || []).forEach(function (s, i) { score[s] = (score[s] || 0) + 2 - i * 0.2; });
      needs.forEach(function (n) { (byNeed[n] || []).forEach(function (s, i) { score[s] = (score[s] || 0) + 3 - i; }); });
      var list = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; }).filter(function (s) { return s !== 'assessment-and-iep'; }).slice(0, 3);
      list.unshift('assessment-and-iep');
      out.innerHTML = list.map(function (slug, i) {
        var p = data[slug];
        return '<a class="rec' + (i === 0 ? ' first' : '') + '" style="--i:' + i + '" href="' + link(slug) + '">' +
          '<span><b>' + p.name + (i === 0 ? '<span class="pill">Start here</span>' : '') + '</b><small>' + p.short + '</small></span>' +
          '<svg class="ico go" aria-hidden="true"><use href="#i-arrow"/></svg></a>';
      }).join('') + '<p class="finder-note">These are suggestions, not a diagnosis. ' +
        'Every plan is made together with you after a first conversation.</p>';
    };
    finder.addEventListener('change', render);
  }

  /* ---------- Table of contents: highlight current section ---------- */
  var tocLinks = $$('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in w) {
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) tocLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    tocLinks.forEach(function (a) { var t = d.getElementById(a.getAttribute('href').slice(1)); if (t) tio.observe(t); });
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    var t = $('.toast') || d.body.appendChild(Object.assign(d.createElement('div'), { className: 'toast', role: 'status' }));
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 4200);
  }

  /* ---------- Copy buttons (UPI ID) ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      var done = function () { toast('Copied: ' + v); };
      if (navigator.clipboard && w.isSecureContext) navigator.clipboard.writeText(v).then(done, function () { w.prompt('Copy this UPI ID:', v); });
      else w.prompt('Copy this UPI ID:', v);
    });
  });

  /* ---------- Tabs (ways to donate) ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[role=tab]', box);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab, panel = d.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
      });
    });
    var fromHash = function () {
      var t = location.hash && $('[role=tab][aria-controls="' + location.hash.slice(1) + '"]', box);
      if (t) { select(t); box.scrollIntoView({ block: 'start' }); return true; }
    };
    if (!fromHash()) select(tabs[0]);
    w.addEventListener('hashchange', fromHash);
  });

  /* ---------- Donation pop-up: shown once, a few seconds after a new visitor arrives ---------- */
  var pop = d.getElementById('donate-pop');
  if (pop && typeof pop.showModal === 'function') {
    var KEY = 'samriddhi-donate-pop', DAYS = 14, last = 0;
    var remember = function () { try { localStorage.setItem(KEY, String(Date.now())); } catch (err) { /* storage blocked */ } };
    try { last = parseInt(localStorage.getItem(KEY), 10) || 0; } catch (err) { last = -1; }
    var path = location.pathname;
    var skip = /\/(donate|contact|privacy-policy)\/(index\.html)?$/.test(path) || /404\.html$/.test(path);
    if (/\/donate\/(index\.html)?$/.test(path)) remember();
    if (!skip && last >= 0 && Date.now() - last > DAYS * 864e5) {
      var wide = w.matchMedia('(min-width: 900px)');
      var openPop = function () {
        if (pop.open) return;
        var a = d.activeElement;
        if (root.classList.contains('nav-open') || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return setTimeout(openPop, 4000);
        remember();
        if (wide.matches) pop.showModal(); else pop.show();
        root.classList.add('pop-open');
      };
      setTimeout(openPop, 5000);
    }
    pop.addEventListener('close', function () { root.classList.remove('pop-open'); });
    $$('[data-pop-close]', pop).forEach(function (b) { b.addEventListener('click', function () { pop.close(); }); });
    pop.addEventListener('click', function (e) { if (e.target === pop) pop.close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop.open) pop.close(); });
  }

  /* ---------- Photo viewer: opens gallery photos large, with previous / next ---------- */
  var shots = $$('[data-lightbox]');
  if (shots.length && typeof d.createElement('dialog').showModal === 'function') {
    var svg = function (p) { return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
    var arrow = svg('<path d="M5 12h14M13 6l6 6-6 6"/>');
    var lb = d.createElement('dialog');
    lb.className = 'lightbox';
    lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = '<div class="lb-stage"><p class="lb-count" aria-live="polite"></p><img alt=""><p class="lb-cap"></p>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">' + arrow + '</button>' +
      '<button class="lb-btn lb-next" type="button" aria-label="Next photo">' + arrow + '</button>' +
      '<button class="lb-btn lb-close" type="button" aria-label="Close">' + svg('<path d="M18 6 6 18M6 6l12 12"/>') + '</button></div>';
    d.body.appendChild(lb);
    var lbImg = $('img', lb), lbCap = $('.lb-cap', lb), lbCount = $('.lb-count', lb), at = 0, opener = null;
    var showShot = function (i) {
      at = (i + shots.length) % shots.length;
      var a = shots[at], img = $('img', a), cap = a.parentNode.querySelector('figcaption');
      lbImg.src = a.getAttribute('href');
      lbImg.alt = img ? img.alt : '';
      lbCap.textContent = cap ? cap.textContent : '';
      lbCount.textContent = (at + 1) + ' of ' + shots.length;
    };
    shots.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        opener = a;
        showShot(i);
        lb.showModal();
      });
    });
    $('.lb-prev', lb).addEventListener('click', function () { showShot(at - 1); });
    $('.lb-next', lb).addEventListener('click', function () { showShot(at + 1); });
    $('.lb-close', lb).addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); showShot(at + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); showShot(at - 1); }
    });
    var touchX = null;
    lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) showShot(at + (dx < 0 ? 1 : -1));
      touchX = null;
    });
    lb.addEventListener('close', function () { if (opener) opener.focus(); });
  }

  /* ---------- Enquiry form ---------- */
  var form = d.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var endpoint = form.getAttribute('data-endpoint'), status = $('.form-status', form);
      if (endpoint) {
        status.textContent = 'Sending…';
        fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            form.reset(); status.textContent = '';
            toast('Thank you! We have received your message and will call you back soon.');
          })
          .catch(function () { status.textContent = 'Sorry, something went wrong. Please call or WhatsApp us instead.'; });
        return;
      }
      var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
      var body = 'Name: ' + v('name') + '\nPhone: ' + v('phone') + '\nEmail: ' + v('email') + '\nCentre: ' + v('centre') +
        '\nInterested in: ' + v('interest') + "\nChild's age: " + v('age') + '\n\n' + v('message');
      w.location.href = 'mailto:' + form.getAttribute('data-email') + '?subject=' +
        encodeURIComponent('Enquiry from website – ' + v('name')) + '&body=' + encodeURIComponent(body);
      toast('Your email app should open with your message ready to send.');
    });
  }

  /* ---------- Google Analytics, loaded after the page is ready ---------- */
  var ga = root.getAttribute('data-ga');
  if (ga && location.protocol !== 'file:') {
    var loadGA = function () {
      var s = d.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga; d.head.appendChild(s);
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () { w.dataLayer.push(arguments); };
      w.gtag('js', new Date()); w.gtag('config', ga);
    };
    if (d.readyState === 'complete') setTimeout(loadGA, 1500);
    else w.addEventListener('load', function () { setTimeout(loadGA, 1500); });
  }
})();
