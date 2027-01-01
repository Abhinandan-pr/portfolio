(function () {
  // 1. Theme Switcher
  var themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ui-theme', next); } catch (e) {}
    });
  }

  // 2. Mobile Navigation Drawer
  var menuBtn = document.getElementById('mobile-menu-btn');
  var drawer = document.getElementById('mobile-nav-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      drawer.hidden = expanded;
    });
  }

  // 3. Reading Progress Bar
  var progressBar = document.getElementById('reading-progress-bar');
  if (progressBar) {
    var updateProgress = function () {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // 4. Auto-generated Table of Contents for Articles/Research
  var tocNav = document.getElementById('article-toc');
  var prose = document.querySelector('.article-body.prose');
  if (tocNav && prose) {
    var headings = prose.querySelectorAll('h2, h3');
    if (headings.length > 0) {
      var list = document.createElement('ul');
      headings.forEach(function (h, idx) {
        if (!h.id) {
          h.id = 'sec-' + idx + '-' + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        if (h.tagName === 'H3') a.className = 'toc-h3';
        li.appendChild(a);
        list.appendChild(li);
      });
      tocNav.appendChild(list);
    } else {
      var tocBox = document.getElementById('toc-container');
      if (tocBox) tocBox.style.display = 'none';
    }
  }

  // 5. Copy Buttons (Canonical URL & Code Blocks)
  document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!target || !navigator.clipboard) return;
      navigator.clipboard.writeText(target.textContent.trim()).then(function () {
        var orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = orig; }, 1600);
      });
    });
  });

  // 6. Category / Domain Filter Buttons
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targetSelector = group.getAttribute('data-filter-group');
    var items = document.querySelectorAll(targetSelector);
    var buttons = group.querySelectorAll('[data-filter]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        items.forEach(function (el) {
          var tags = (el.getAttribute('data-domain') || '').toLowerCase();
          el.style.display = (val === 'all' || tags.indexOf(val.toLowerCase()) !== -1) ? '' : 'none';
        });
      });
    });
  });

  // 7. Client-Side Search Modal
  var modal = document.getElementById('search-modal');
  var openBtn = document.getElementById('open-search-btn');
  var input = document.getElementById('search-input');
  var resultsEl = document.getElementById('search-results');
  var searchData = null;

  function loadIndex() {
    if (searchData) return Promise.resolve(searchData);
    var base = window.SITE_BASEURL || '';
    return fetch(base + '/search.json')
      .then(function (r) { return r.json(); })
      .then(function (data) { searchData = data; return data; })
      .catch(function () { return []; });
  }

  function openSearch() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    loadIndex();
    setTimeout(function () { if (input) input.focus(); }, 40);
  }

  function closeSearch() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
  }

  if (openBtn) openBtn.addEventListener('click', openSearch);
  document.querySelectorAll('[data-close-search]').forEach(function (el) {
    el.addEventListener('click', closeSearch);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
    }
  });

  if (input && resultsEl) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      if (!q) {
        resultsEl.innerHTML = '<p class="search-empty">Type to search across case studies, experience, projects, and skills.</p>';
        return;
      }
      loadIndex().then(function (items) {
        var hits = items.filter(function (it) {
          return (it.title + ' ' + it.description + ' ' + it.domain + ' ' + it.content).toLowerCase().indexOf(q) !== -1;
        }).slice(0, 10);

        if (hits.length === 0) {
          resultsEl.innerHTML = '<p class="search-empty">No matching pages found for "' + q.replace(/</g, '&lt;') + '".</p>';
          return;
        }
        resultsEl.innerHTML = hits.map(function (h) {
          return '<a class="search-hit" href="' + h.url + '">' +
            '<span class="search-hit-type">' + h.type + ' · ' + h.domain + '</span>' +
            '<span class="search-hit-title">' + h.title + '</span>' +
            '<span class="search-hit-desc">' + h.description + '</span>' +
            '</a>';
        }).join('');
      });
    });
  }

  // 8. Auto-Update Experience Duration & Days Since Career Start
  function parseYmd(str) {
    var parts = (str || '').split('-');
    if (parts.length !== 3) return null;
    return {
      y: parseInt(parts[0], 10),
      m: parseInt(parts[1], 10),
      d: parseInt(parts[2], 10)
    };
  }

  function calcExperience(startStr, endStr) {
    var s = parseYmd(startStr);
    if (!s) return null;
    var now = new Date();
    var e = endStr ? parseYmd(endStr) : {
      y: now.getFullYear(),
      m: now.getMonth() + 1,
      d: now.getDate()
    };
    if (!e) return null;

    var startUtc = Date.UTC(s.y, s.m - 1, s.d);
    var endUtc = Date.UTC(e.y, e.m - 1, e.d);
    var days = Math.max(0, Math.floor((endUtc - startUtc) / 86400000));

    var totalMonths = (e.y - s.y) * 12 + (e.m - s.m);
    if (e.d < s.d) totalMonths -= 1;
    totalMonths = Math.max(0, totalMonths);

    var yrs = Math.floor(totalMonths / 12);
    var mos = totalMonths % 12;
    var parts = [];
    if (yrs > 0) parts.push(yrs + (yrs === 1 ? ' yr' : ' yrs'));
    if (mos > 0 || yrs === 0) parts.push(mos + (mos === 1 ? ' mo' : ' mos'));

    return {
      duration: parts.join(' '),
      days: days,
      daysText: days.toLocaleString('en-IN') + (days === 1 ? ' day' : ' days')
    };
  }

  document.querySelectorAll('[data-career-start]').forEach(function (container) {
    var startStr = container.getAttribute('data-career-start');
    var endStr = container.getAttribute('data-career-end') || '';
    var stats = calcExperience(startStr, endStr);
    if (!stats) return;

    container.querySelectorAll('[data-exp-duration]').forEach(function (el) {
      el.textContent = stats.duration;
    });
    container.querySelectorAll('[data-exp-days]').forEach(function (el) {
      el.textContent = stats.daysText;
    });
    container.querySelectorAll('[data-exp-full]').forEach(function (el) {
      el.textContent = stats.duration + ' (' + stats.daysText + ')';
    });
  });
})();
