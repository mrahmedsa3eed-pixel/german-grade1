/* Private visit counter (GoatCounter: no cookies, no personal data). Fails silently offline. */
(function () {
  try {
    var h = location.hostname;
    if (h === 'localhost' || h === '127.0.0.1' || h === '' || /^192\.168\./.test(h)) return;
    if (/[?&#]notrack\b/.test(location.href)) { try { localStorage.setItem('gc-skip', '1'); } catch (e) {} }
    try { if (localStorage.getItem('gc-skip') === '1') return; } catch (e) {}
    var BASE = '/german-grade1';
    var loaded = false, queue = [];
    function path() {
      var p = location.pathname.replace(BASE, '') || '/';
      if (p === '/' || p === '/index.html') { var r = location.hash.replace(/^#/, ''); return r && r !== '/' ? r : '/'; }
      return p;
    }
    function send(o) {
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(o); } catch (e) {}
    }
    function count(o) { if (!navigator.onLine) return; if (loaded) send(o); else queue.push(o); }
    window.goatcounter = { no_onload: true, endpoint: 'https://german-grade1.goatcounter.com/count' };
    function load() {
      if (!navigator.onLine) return;
      var s = document.createElement('script');
      s.async = true; s.src = 'https://gc.zgo.at/count.js';
      s.onload = function () { loaded = true; queue.splice(0).forEach(send); };
      s.onerror = function () {};
      document.head.appendChild(s);
    }
    count({ path: path() });
    if (location.pathname.replace(BASE, '') === '/' || /index\.html$/.test(location.pathname) && location.pathname.indexOf('/games/') < 0) {
      window.addEventListener('hashchange', function () { count({ path: path() }); });
    }
    try {
      if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
        if (!sessionStorage.getItem('gc-sa')) { sessionStorage.setItem('gc-sa', '1'); count({ path: 'event/opened-from-home-screen', title: 'Opened from home screen', event: true }); }
      }
    } catch (e) {}
    window.addEventListener('appinstalled', function () {
      count({ path: 'event/app-installed', title: 'Added to home screen', event: true });
    });
    if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
  } catch (e) {}
})();
