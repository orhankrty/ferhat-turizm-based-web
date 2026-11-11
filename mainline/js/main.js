/* ==================================================================
 * Mainline — main.js
 * Vanilla JavaScript, no jQuery. One function per feature,
 * guard clauses for missing elements. Edit the settings below.
 * ================================================================== */
(function () {
  'use strict';

  /* ---------------- Settings ---------------- */

  // Call-out fee bands. Times are 24h, local to the visitor's device.
  var BANDS = {
    day:   { label: 'Daytime',        fee: 69,  shift: '6 on the road' },
    eve:   { label: 'Evening & Sat',  fee: 99,  shift: '3 on call' },
    night: { label: 'Night & Sun',    fee: 129, shift: '2 on call' }
  };

  // Travel zones and the districts in each. Postcode checkers, the map,
  // the district card and the booking estimate all read from here.
  var ZONES = {
    core:  { label: 'Core zone',  fee: 0,  eta: '45–60 min', planned: 'Next working day' },
    outer: { label: 'Outer zone', fee: 15, eta: '60–90 min', planned: 'Within 2 working days' },
    edge:  { label: 'Edge zone',  fee: 30, eta: '90–120 min', planned: 'Within 3 working days' }
  };
  var DISTRICTS = {
    KB1:  { name: 'Kettlebrook Centre', zone: 'core',  eta: '40–55 min', note: 'Town centre terraces and flats above shops. Parking permits provided by us.' },
    KB2:  { name: 'Old Wharf',          zone: 'core',  eta: '30–45 min', note: 'Home of the depot. Vans pass through Old Wharf at the start and end of every shift.' },
    KB3:  { name: 'Millbank',           zone: 'core',  eta: '45–60 min', note: 'Victorian semis south of the river, plenty of original lead supply pipe still about.' },
    KB4:  { name: 'Ashvale',            zone: 'core',  eta: '45–60 min', note: 'Post-war estates and new builds. Unvented cylinders are common here.' },
    KB5:  { name: 'Hollins Cross',      zone: 'core',  eta: '45–60 min', note: 'Hillside streets with older stopcocks under the pavement. We carry the long key.' },
    KB6:  { name: 'Fernley',            zone: 'outer', eta: '60–80 min', note: 'Village and farm cottages, some on private water supplies and septic tanks.' },
    KB7:  { name: 'Upper Thorne',       zone: 'outer', eta: '60–90 min', note: 'Detached homes with long drain runs. A popular area for our CCTV surveys.' },
    KB8:  { name: 'Sallow Green',       zone: 'outer', eta: '60–80 min', note: 'Business park and new housing east of the ring road.' },
    KB9:  { name: 'Brookside Park',     zone: 'outer', eta: '65–90 min', note: 'Garden suburb. Mature trees mean root ingress in clay drains.' },
    KB10: { name: 'Coldwater',          zone: 'edge',  eta: '90–120 min', note: 'Moorland hamlets. Emergencies when an engineer is free, planned work any weekday.' },
    KB11: { name: 'Ravensmoor',         zone: 'edge',  eta: '90–120 min', note: 'Market village with a Tuesday and Thursday planned-work round.' },
    KB12: { name: 'Lower Hatch',        zone: 'edge',  eta: '90–120 min', note: 'Riverside cottages. We visit on Mondays and Wednesdays for planned work.' }
  };

  // Typical job ranges (daytime, parts and VAT included) for the estimate.
  var JOBS = {
    sink: [85, 140], toilet: [90, 150], outside: [120, 195], cctv: [150, 220],
    drip: [75, 130], pressure: [95, 150], trace: [180, 320], floor: [260, 540],
    noheat: [110, 260], service: [95, 135], element: [120, 210], instant: [650, 1100], gasheater: [1200, 1800], cylinder: [1450, 1950],
    appliance: [85, 140], toiletfit: [180, 320], sinkfit: [180, 290], shower: [260, 480], bathroom: [3900, 6500],
    tap: [140, 210], stopcock: [150, 260], lead: [220, 450], flat: [2100, 3200], house: [3800, 6200],
    other: [69, 180]
  };
  var URGENCY = { today: 60, '48h': 0, week: 0, flex: -10 };
  var OUT_OF_HOURS_FEE = 30;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var money = function (n) { return '£' + Math.round(n).toLocaleString('en-GB'); };

  /* ---------------- Helpers ---------------- */

  function currentBand(d) {
    var day = d.getDay(), h = d.getHours();
    if (day === 0 || h < 7 || h >= 22) return 'night';
    if (day === 6 || h >= 18) return 'eve';
    return 'day';
  }

  function fmtHour(h) {
    var s = h >= 12 ? 'pm' : 'am', v = h % 12 || 12;
    return v + s;
  }

  // Accepts "KB3 2HD", "kb32hd" or just "KB3". Returns { code, district } or null.
  function parsePostcode(value) {
    var s = (value || '').toUpperCase().replace(/\s+/g, '');
    if (!s) return null;
    var outward = /^[A-Z]{1,2}\d{1,2}[A-Z]?\d[A-Z]{2}$/.test(s) ? s.slice(0, -3) : s;
    if (!/^[A-Z]{1,2}\d{1,2}[A-Z]?$/.test(outward)) return { code: outward, invalid: true };
    return { code: outward, district: DISTRICTS[outward] || null };
  }

  function describePostcode(res) {
    if (!res) return { cls: '', html: '' };
    if (res.invalid) return { cls: 'is-none', html: 'That does not look like a postcode. Try the format KB3 2HD.' };
    if (!res.district) return { cls: 'is-none', html: '<span class="badge-zone">Not covered</span>' + res.code + ' is outside our map. Call us and we will recommend a plumber nearby, or ask about larger planned jobs.' };
    var d = res.district, z = ZONES[d.zone];
    var fee = z.fee ? money(z.fee) + ' travel fee' : 'no travel fee';
    return { cls: 'is-' + d.zone, html: '<span class="badge-zone">' + z.label + '</span>Yes, we cover ' + res.code + ' ' + d.name + ': ' + fee + ', emergency arrival ' + d.eta + '.' };
  }

  /* ---------------- Navigation ---------------- */

  function initNav() {
    var toggler = $('.navbar-toggler');
    var menu = $('#primary-nav');
    if (!toggler || !menu) return;
    menu.addEventListener('show.bs.collapse', function () { toggler.setAttribute('aria-label', 'Close menu'); });
    menu.addEventListener('hide.bs.collapse', function () { toggler.setAttribute('aria-label', 'Open menu'); });
    $$('a', menu).forEach(function (link) {
      link.addEventListener('click', function () {
        if (!menu.classList.contains('show') || !window.bootstrap) return;
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        toggler.focus();
      }
    });
  }

  function initHeaderShadow() {
    var header = $('.site-header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- Live status: topbar, hero ticket ---------------- */

  function initLiveStatus() {
    var now = new Date();
    var band = currentBand(now);
    var oncall = $('[data-oncall]');
    if (oncall) {
      oncall.textContent = band === 'day' ? 'Office open now' : 'Plumbers on call now';
    }
    var today = $('[data-today]');
    if (today) today.textContent = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    var fee = $('[data-band-fee]');
    if (fee) fee.textContent = money(BANDS[band].fee) + ' (' + BANDS[band].label.toLowerCase() + ')';
    var shift = $('[data-on-shift]');
    if (shift) shift.textContent = BANDS[band].shift;

    var slot = $('[data-next-slot]');
    if (slot) {
      var h = now.getHours(), day = now.getDay();
      var start = h + 2;
      if (day >= 1 && day <= 5 && start <= 16) {
        slot.textContent = 'Today ' + fmtHour(start) + '–' + fmtHour(start + 2);
      } else {
        var next = new Date(now);
        do { next.setDate(next.getDate() + 1); } while (next.getDay() === 0);
        var label = (next.getDay() === (day + 1) % 7) ? 'Tomorrow' : next.toLocaleDateString('en-GB', { weekday: 'long' });
        slot.textContent = label + ' 8–10am';
      }
    }
  }

  /* ---------------- Call-out rate tabs ---------------- */

  function initRateTabs() {
    var tabs = $$('.rate-tab');
    if (!tabs.length) return;
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    var band = currentBand(new Date());
    var current = tabs.filter(function (t) { return t.dataset.band === band; })[0] || tabs[0];
    select(current);
    var note = $('[data-rate-now]');
    if (note) {
      note.textContent = 'Right now the ' + BANDS[band].label.toLowerCase() + ' rate applies: ' + money(BANDS[band].fee) + ' call-out.';
      note.hidden = false;
    }
  }

  /* ---------------- Reveal + counters ---------------- */

  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initCounters() {
    var els = $$('[data-count]');
    if (!els.length || reduceMotion || !('IntersectionObserver' in window)) return;
    var run = function (el) {
      var target = parseInt(el.dataset.count, 10), t0 = null, dur = 1300;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-GB');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Postcode checkers ---------------- */

  function initPostcodeChecks() {
    $$('form[data-postcode-check]').forEach(function (form) {
      var input = $('input', form);
      var out = $('.pc-out', form);
      if (!input || !out) return;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var res = parsePostcode(input.value);
        if (!res) { out.className = 'pc-out is-none'; out.textContent = 'Enter a postcode, for example KB3 2HD.'; input.focus(); return; }
        var d = describePostcode(res);
        out.className = 'pc-out ' + d.cls;
        out.innerHTML = d.html;
        $$('.area-map .d').forEach(function (p) { p.classList.toggle('is-hit', p.dataset.code === res.code); });
        if (res.district) document.dispatchEvent(new CustomEvent('district:pick', { detail: res.code }));
      });
    });
  }

  /* ---------------- Area map + district card ---------------- */

  function initAreaMap() {
    var card = $('[data-district-card]');
    var map = $('.area-map:not(.mini)');
    if (!card || !map) return;
    var polys = $$('.d', map);
    var buttons = $$('[data-pick]');

    var show = function (code) {
      var d = DISTRICTS[code];
      if (!d) return;
      var z = ZONES[d.zone];
      card.innerHTML =
        '<p class="dc-code">' + code + '</p>' +
        '<h3 class="dc-name">' + d.name + '</h3>' +
        '<p class="dc-zone"><span class="zone-pill zone-' + d.zone + '">' + z.label + '</span></p>' +
        '<dl class="dc-facts">' +
          '<div><dt>Emergency arrival</dt><dd>' + d.eta + '</dd></div>' +
          '<div><dt>Travel fee</dt><dd>' + (z.fee ? money(z.fee) : 'None') + '</dd></div>' +
          '<div><dt>Planned work</dt><dd>' + z.planned + '</dd></div>' +
        '</dl>' +
        '<p class="dc-note">' + d.note + '</p>' +
        '<a class="btn btn-water w-100" href="booking.html?postcode=' + code + '">Book in ' + d.name + '</a>';
      polys.forEach(function (p) {
        var on = p.dataset.code === code;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) p.parentNode.appendChild(p); // bring the outline to the front
      });
      buttons.forEach(function (b) { b.classList.toggle('is-active', b.dataset.pick === code); b.setAttribute('aria-pressed', b.dataset.pick === code ? 'true' : 'false'); });
    };

    polys.forEach(function (p) {
      p.addEventListener('click', function () { show(p.dataset.code); });
      p.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(p.dataset.code); }
      });
    });
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        show(b.dataset.pick);
        if (window.innerWidth < 992) card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    });
    document.addEventListener('district:pick', function (e) { show(e.detail); });
    show('KB2');
  }

  /* ---------------- Services page: sticky chip nav ---------------- */

  function initServiceNav() {
    var nav = $('.svc-nav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var links = $$('a', nav);
    var list = $('ul', nav);
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var a = byId[en.target.id];
        if (!a) return;
        links.forEach(function (l) { l.classList.toggle('is-active', l === a); });
        if (list && list.scrollWidth > list.clientWidth) list.scrollLeft = a.offsetLeft - 20;
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('.svc-block').forEach(function (b) { io.observe(b); });
  }

  /* ---------------- Booking: job list, estimate, photos ---------------- */

  function initBooking() {
    var form = $('#booking-form');
    if (!form) return;
    var jobSel = $('#bk-job', form);
    var pc = $('#bk-pc', form);
    var pcOut = $('#bk-pc-out');
    var dateIn = $('#bk-date', form);
    var groups = jobSel ? $$('optgroup', jobSel).map(function (g) { return g.cloneNode(true); }) : [];
    var params = new URLSearchParams(window.location.search);

    // Earliest date: today
    if (dateIn) {
      var t = new Date(), iso = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      dateIn.min = iso;
      if (!dateIn.value) dateIn.value = iso;
    }

    // Prefill from links like booking.html?type=heater or ?postcode=KB7
    var preType = params.get('type');
    if (preType) {
      var radio = form.querySelector('input[name="type"][value="' + preType.replace(/[^a-z]/g, '') + '"]');
      if (radio) radio.checked = true;
    }
    if (pc && params.get('postcode')) pc.value = params.get('postcode').slice(0, 8);

    var currentType = function () {
      var r = form.querySelector('input[name="type"]:checked');
      return r ? r.value : 'drain';
    };

    var fillJobs = function () {
      if (!jobSel) return;
      var type = currentType();
      var g = groups.filter(function (x) { return x.dataset.type === type; })[0];
      jobSel.innerHTML = '';
      if (g) $$('option', g).forEach(function (o) { jobSel.appendChild(o.cloneNode(true)); });
    };

    var pcState = function () {
      var res = parsePostcode(pc ? pc.value : '');
      var d = describePostcode(res);
      if (pcOut) { pcOut.className = 'pc-out ' + d.cls; pcOut.innerHTML = d.html; }
      return res;
    };

    var gauge = $('.gauge');
    var update = function () {
      var key = jobSel ? jobSel.value : 'other';
      var job = JOBS[key] || JOBS.other;
      var low = job[0], high = job[1];
      var lines = [['Typical job range', money(job[0]) + '–' + money(job[1])]];

      var urg = form.querySelector('input[name="urgency"]:checked');
      var u = urg ? URGENCY[urg.value] || 0 : 0;
      if (u > 0) lines.push(['Priority dispatch today', '+' + money(u)]);
      if (u < 0) lines.push(['Flexible timing', '−' + money(-u)]);
      low += u; high += u;

      var wins = $$('input[name="window"]:checked', form).map(function (c) { return c.value; });
      var ooh = wins.filter(function (w) { return w === 'eve' || w === 'sat'; }).length;
      if (wins.length && ooh === wins.length) {
        low += OUT_OF_HOURS_FEE; high += OUT_OF_HOURS_FEE;
        lines.push(['Evening or Saturday slot', '+' + money(OUT_OF_HOURS_FEE)]);
      } else if (ooh) {
        high += OUT_OF_HOURS_FEE;
        lines.push(['If we come evening or Sat', 'up to +' + money(OUT_OF_HOURS_FEE), 'warn']);
      }

      var res = parsePostcode(pc ? pc.value : '');
      if (res && res.district) {
        var z = ZONES[res.district.zone];
        if (z.fee) { low += z.fee; high += z.fee; }
        lines.push(['Travel, ' + res.code + ' ' + z.label.toLowerCase(), z.fee ? '+' + money(z.fee) : 'None']);
      } else if (res && !res.invalid) {
        lines.push(['Travel', 'Outside our area', 'warn']);
      } else {
        lines.push(['Travel', 'Add your postcode', 'warn']);
      }

      var lowEl = $('[data-est-low]'), highEl = $('[data-est-high]'), jobEl = $('[data-est-job]'), list = $('[data-est-lines]');
      if (lowEl) lowEl.textContent = money(low);
      if (highEl) highEl.textContent = money(high);
      var mini = $('[data-est-mini]');
      if (mini) mini.textContent = money(low) + '–' + money(high);
      if (jobEl && jobSel && jobSel.selectedOptions[0]) jobEl.textContent = jobSel.selectedOptions[0].textContent;
      if (list) {
        list.innerHTML = lines.map(function (l) {
          return '<li' + (l[2] ? ' class="is-warn"' : '') + '><span>' + l[0] + '</span><span>' + l[1] + '</span></li>';
        }).join('');
      }
      if (gauge) {
        var mid = (low + high) / 2;
        var frac = Math.max(0, Math.min(1, Math.log(mid / 50) / Math.log(7000 / 50)));
        gauge.style.setProperty('--off', String(100 - frac * 100));
        var needle = $('.g-needle', gauge);
        if (needle) needle.style.setProperty('--a', (frac * 180 - 90).toFixed(1) + 'deg');
      }
    };

    $$('input[name="type"]', form).forEach(function (r) { r.addEventListener('change', function () { fillJobs(); update(); }); });
    form.addEventListener('change', update);
    if (pc) {
      pc.addEventListener('input', update);
      pc.addEventListener('blur', function () { if (pc.value.trim()) pcState(); });
    }
    fillJobs();
    if (pc && pc.value) pcState();
    update();

    initPhotos(form);

    // Extra validation for booking: postcode must be one we cover.
    form.addEventListener('validate:extra', function (e) {
      if (!pc) return;
      var res = pcState();
      if (!res || res.invalid || !res.district) { e.detail.invalid.push(pc); }
    });
    form.addEventListener('validate:success', function () {
      var ref = $('[data-ref]', form);
      if (ref) ref.textContent = 'ML-' + String(Math.floor(1000 + Math.random() * 9000));
      var sum = $('[data-summary]', form);
      if (sum) {
        var opt = jobSel && jobSel.selectedOptions[0] ? jobSel.selectedOptions[0].textContent : '';
        sum.textContent = opt + ' · ' + ($('[data-est-low]') || {}).textContent + '–' + ($('[data-est-high]') || {}).textContent + ' estimated · ' + (pc ? pc.value.toUpperCase() : '');
      }
    });
  }

  function initPhotos(form) {
    var input = $('#bk-photos', form);
    var zone = $('.dropzone', form);
    var list = $('.thumbs', form);
    if (!input || !list) return;
    var MAX = 4;
    var files = [];
    var canSync = typeof DataTransfer === 'function';

    var sync = function () {
      if (!canSync) return;
      try {
        var dt = new DataTransfer();
        files.forEach(function (f) { dt.items.add(f); });
        input.files = dt.files;
      } catch (err) { /* older browsers keep the native list */ }
    };
    var render = function () {
      $$('img', list).forEach(function (img) { URL.revokeObjectURL(img.src); });
      list.innerHTML = '';
      files.forEach(function (f, i) {
        var li = document.createElement('li');
        var img = document.createElement('img');
        img.src = URL.createObjectURL(f);
        img.alt = 'Photo ' + (i + 1) + ': ' + f.name;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Remove photo ' + (i + 1));
        btn.innerHTML = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
        btn.addEventListener('click', function () { files.splice(i, 1); sync(); render(); input.focus(); });
        li.appendChild(img); li.appendChild(btn);
        list.appendChild(li);
      });
    };
    var add = function (fileList) {
      Array.prototype.slice.call(fileList || []).forEach(function (f) {
        if (files.length < MAX && /^image\//.test(f.type)) files.push(f);
      });
      sync(); render();
    };

    input.addEventListener('change', function () {
      var picked = Array.prototype.slice.call(input.files || []);
      if (canSync) { files = []; }
      add(picked);
    });
    if (zone) {
      ['dragenter', 'dragover'].forEach(function (ev) {
        zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('is-over'); });
      });
      ['dragleave', 'drop'].forEach(function (ev) {
        zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.remove('is-over'); });
      });
      zone.addEventListener('drop', function (e) { if (e.dataTransfer) add(e.dataTransfer.files); });
    }
  }

  /* ---------------- Forms: validation + success state ---------------- */

  function initForms() {
    $$('form[data-validate]').forEach(function (form) {
      var errorFor = function (field) {
        var ids = (field.getAttribute('aria-describedby') || '').split(/\s+/);
        for (var i = 0; i < ids.length; i++) {
          var el = ids[i] && document.getElementById(ids[i]);
          if (el && el.classList.contains('field-error')) return el;
        }
        return null;
      };
      var mark = function (field, bad) {
        field.classList.toggle('is-invalid', bad);
        if (bad) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
        var err = errorFor(field);
        if (err) err.classList.toggle('show', bad);
      };
      var fields = $$('input, select, textarea', form).filter(function (f) { return f.type !== 'radio' && f.type !== 'file' && f.name !== 'window'; });

      fields.forEach(function (f) {
        f.addEventListener('blur', function () { if (f.classList.contains('is-invalid') || f.value) mark(f, !f.checkValidity()); });
        f.addEventListener('input', function () { if (f.classList.contains('is-invalid')) mark(f, !f.checkValidity()); });
        f.addEventListener('change', function () { if (f.type === 'checkbox') mark(f, !f.checkValidity()); });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var invalid = [];
        fields.forEach(function (f) { var bad = !f.checkValidity(); mark(f, bad); if (bad) invalid.push(f); });

        $$('[data-group-required]', form).forEach(function (g) {
          var ok = $$('input:checked', g).length > 0;
          var err = document.getElementById(g.getAttribute('aria-describedby'));
          if (err) err.classList.toggle('show', !ok);
          if (!ok) invalid.push($('input', g));
        });

        var extra = new CustomEvent('validate:extra', { detail: { invalid: [] } });
        form.dispatchEvent(extra);
        extra.detail.invalid.forEach(function (f) { mark(f, true); invalid.push(f); });

        if (invalid.length) { invalid[0].focus(); return; }
        form.dispatchEvent(new CustomEvent('validate:success'));
        form.classList.add('is-sent');
        var ok = $('.form-success', form);
        if (ok) {
          ok.focus();
          var top = form.getBoundingClientRect().top + window.scrollY - 110;
          window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      });
    });
  }

  /* ---------------- Contact: open status, copy address ---------------- */

  function initOpenStatus() {
    var list = $('[data-hours]');
    var badge = $('[data-open-status]');
    if (!list || !badge) return;
    var now = new Date(), day = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    var row = list.querySelector('[data-day="' + day + '"]');
    if (!row) return;
    row.classList.add('is-today');
    var open = parseFloat(row.dataset.open), close = parseFloat(row.dataset.close);
    if (!isNaN(open) && h >= open && h < close) {
      badge.textContent = 'Office open now until ' + fmtHour(close);
      badge.classList.add('is-open');
    } else {
      badge.textContent = 'Office closed · phones answered 24/7';
      badge.classList.add('is-closed');
    }
  }

  function initCopy() {
    $$('[data-copy]').forEach(function (btn) {
      var label = btn.innerHTML;
      btn.addEventListener('click', function () {
        var done = function () {
          btn.textContent = 'Address copied';
          setTimeout(function () { btn.innerHTML = label; }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(btn.dataset.copy).then(done, function () { btn.textContent = btn.dataset.copy; });
        } else {
          btn.textContent = btn.dataset.copy;
        }
      });
    });
  }

  function initYear() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------------- Boot ---------------- */

  function init() {
    initNav();
    initHeaderShadow();
    initLiveStatus();
    initRateTabs();
    initReveal();
    initCounters();
    initPostcodeChecks();
    initAreaMap();
    initServiceNav();
    initBooking();
    initForms();
    initOpenStatus();
    initCopy();
    initYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
