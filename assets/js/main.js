/* =====================================================================
   Samriddhi – A Learning Foundation | interactions & motion
   Plain JavaScript, no libraries. Loaded with "defer".
   ===================================================================== */
(function () {
  'use strict';
  var d = document, root = d.documentElement, w = window;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = w.matchMedia('(hover: hover) and (pointer: fine)').matches;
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

  /* ---------- Header state, scroll progress, back-to-top ---------- */
  var lastY = w.scrollY, ticking = false, toTop = $('.to-top');
  function onScroll() {
    var y = w.scrollY, max = root.scrollHeight - root.clientHeight;
    var p = max > 0 ? Math.min(1, y / max) : 0;
    root.style.setProperty('--p', p.toFixed(4));
    root.classList.toggle('scrolled', y > 10);
    if (!root.classList.contains('nav-open')) {
      root.classList.toggle('hdr-hide', y > 420 && y > lastY + 4);
      if (y < lastY - 4) root.classList.remove('hdr-hide');
    }
    if (toTop) toTop.classList.toggle('show', y > 700);
    lastY = y; ticking = false;
  }
  w.addEventListener('scroll', function () { if (!ticking) { ticking = true; raf(onScroll); } }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { w.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.nav-toggle'), nav = $('#primary-nav'), hdr = $('.site-header');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      root.classList.remove('hdr-hide');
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

  /* ---------- Scroll reveal (staggered) ---------- */
  var revealSel = ['.section-head', '.card', '.split > *', '.steps > li', '.faq details', '.fact', '.stat',
    '.quote', '.founder-card', '.social-tile', '.answer', '.table-wrap', '.inline-cta', '.cta-band', '.finder',
    '.map', '.panel', '.tags li', '.checks li', '.prose > h2', '.prose > p', '.prose > ul', '.prose > ol',
    '.prose > blockquote', '.carousel', '.cred-list li', '.toc', '.help-card', '.e404'].join(',');
  var revealEls = $$(revealSel).filter(function (el) {
    return !el.closest('.hero, .page-hero, .site-footer, .site-header, .rv');
  });
  revealEls.forEach(function (el) {
    el.classList.add('rv');
    if (el.matches('.split > :first-child')) el.classList.add('rv-left');
    if (el.matches('.stat, .social-tile, .cta-band, .finder')) el.classList.add('rv-zoom');
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('rv'); });
    el.style.setProperty('--i', Math.min(sibs.indexOf(el), 8));
  });
  if ('IntersectionObserver' in w && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    $$('.steps.h').forEach(function (el) { io.observe(el); });
    $$('[data-count]').forEach(function (el) { io.observe(el); });
  } else {
    root.classList.add('rv-done');
    $$('.steps.h').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  function runCounter(el) {
    var end = parseFloat(el.getAttribute('data-count')), suffix = el.getAttribute('data-suffix') || '';
    var start = el.hasAttribute('data-from') ? parseFloat(el.getAttribute('data-from')) : 0;
    if (reduce) { el.textContent = end + suffix; return; }
    var t0 = null, dur = 1600;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(start + (end - start) * e) + suffix;
      if (k < 1) raf(step);
    }
    raf(step);
  }
  if ('MutationObserver' in w) {
    $$('[data-count]').forEach(function (el) {
      var mo = new MutationObserver(function () {
        if (el.classList.contains('in')) { mo.disconnect(); runCounter(el); }
      });
      mo.observe(el, { attributes: true, attributeFilter: ['class'] });
      if (reduce || !('IntersectionObserver' in w)) runCounter(el);
    });
  }

  /* ---------- Typewriter ---------- */
  $$('[data-typed]').forEach(function (el) {
    var words = el.getAttribute('data-typed').split('|'), wi = 0, ci = words[0].length, del = true;
    if (reduce) return;
    function tick() {
      var word = words[wi];
      if (del) {
        ci--; el.textContent = word.slice(0, ci);
        if (ci <= 0) { del = false; wi = (wi + 1) % words.length; return setTimeout(tick, 300); }
        return setTimeout(tick, 38);
      }
      ci++; el.textContent = words[wi].slice(0, ci);
      if (ci >= words[wi].length) { del = true; return setTimeout(tick, 1900); }
      setTimeout(tick, 70);
    }
    setTimeout(tick, 2200);
  });

  /* ---------- Card spotlight + 3D tilt ---------- */
  if (finePointer && !reduce) {
    d.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.card, .stat, .fact');
      if (!card) return;
      var r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      if (card.hasAttribute('data-tilt')) {
        card.style.setProperty('--ry', ((x / r.width - 0.5) * 7).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y / r.height) * 7).toFixed(2) + 'deg');
      }
    }, { passive: true });

    /* Hero: photo tilt, chip parallax, cursor glow */
    var hero = $('.hero');
    if (hero) {
      var photo = $('.hero-photo', hero), chips = $$('[data-depth]', hero), spot = $('.spot', hero);
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        if (spot) { spot.style.setProperty('--gx', (e.clientX - r.left) + 'px'); spot.style.setProperty('--gy', (e.clientY - r.top) + 'px'); }
        if (photo) {
          photo.style.setProperty('--ry', (nx * 14).toFixed(2) + 'deg');
          photo.style.setProperty('--rx', (-ny * 12).toFixed(2) + 'deg');
          photo.style.setProperty('--hx', ((nx + 0.5) * 100) + '%');
          photo.style.setProperty('--hy', ((ny + 0.5) * 100) + '%');
        }
        chips.forEach(function (c) {
          var k = parseFloat(c.getAttribute('data-depth'));
          c.style.setProperty('--px', (nx * k).toFixed(1) + 'px');
          c.style.setProperty('--py', (ny * k).toFixed(1) + 'px');
        });
      });
      hero.addEventListener('pointerleave', function () {
        if (photo) { photo.style.setProperty('--rx', '0deg'); photo.style.setProperty('--ry', '0deg'); }
        chips.forEach(function (c) { c.style.setProperty('--px', '0px'); c.style.setProperty('--py', '0px'); });
      });
    }

    /* Magnetic buttons */
    $$('[data-magnetic]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px,' +
          ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- Button ripple ---------- */
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b || reduce) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), span = d.createElement('span');
    span.className = 'ripple';
    span.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(span);
    setTimeout(function () { span.remove(); }, 700);
  });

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
          if (show) { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); card.style.animationDelay = (i * 40) + 'ms'; }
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
      teen: ['special-education', 'life-skills', 'vocational-training'], adult: ['vocational-training', 'life-skills'] };
    var byNeed = { speech: ['speech-therapy'], learning: ['special-education'], attention: ['special-education', 'parent-guidance'],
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
          '<span class="chip-ico tone-' + p.tone + '"><svg class="ico" aria-hidden="true"><use href="#i-' + p.icon + '"/></svg></span>' +
          '<span><b>' + p.name + (i === 0 ? '<span class="pill">Start here</span>' : '') + '</b><small>' + p.short + '</small></span>' +
          '<svg class="ico go" aria-hidden="true"><use href="#i-arrow"/></svg></a>';
      }).join('') + '<p class="muted" style="margin:6px 0 0;font-size:.9rem">These are suggestions, not a diagnosis. ' +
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
