// Ammorack app (PWA): talks to Code.gs through its web app address (doPost), with the secret key.
// It gives app.js the same google.script.run that it has in the Apps Script page, so app.js does not change.
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbwzBPFzikhheli5ORUY-F20cO0ZUNAypgpMT0qg20Vtanwro6mXKosFVYcgxvXmKhSK/exec';
  // the setup link from the email: #k=<key> (and #api=<address> to change the address); kept on this device
  var h = location.hash || '';
  var mk = /[#&]k=([^&]+)/.exec(h), ma = /[#&]api=([^&]+)/.exec(h);
  try {
    if (mk) localStorage.setItem('ammo-key', decodeURIComponent(mk[1]));
    if (ma) localStorage.setItem('ammo-api', decodeURIComponent(ma[1]));
    if (mk || ma) history.replaceState(null, '', location.pathname + location.search);
  } catch (e) {}
  var KEY = '', stored = '';
  try { KEY = localStorage.getItem('ammo-key') || ''; stored = localStorage.getItem('ammo-api') || ''; } catch (e) {}
  if (stored) API = stored;
  window.AMMO_APP = { api: API, hasKey: !!KEY };

  // calls that only read can be tried again when the phone loses the signal for a moment
  var READS = { getData: 1, getStamp: 1, getArchived: 1, getPictures: 1, linkTitle: 1 };
  function once(fn, args) {
    return fetch(API, { method: 'POST', redirect: 'follow', body: JSON.stringify({ key: KEY, fn: fn, args: args }) })
      .then(function (r) { if (!r.ok) throw new Error('Google answered ' + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'no answer'); return j.r; });
  }
  function call(fn, args) {
    if (!READS[fn]) return once(fn, args);
    var tries = 0;
    return new Promise(function (ok, fail) {
      (function go() {
        once(fn, args).then(ok, function (e) {
          // a network error (no signal) is a TypeError; a refused key or a Code.gs error is not tried again
          if (e instanceof TypeError && navigator.onLine && ++tries <= 3) setTimeout(go, [1000, 3000, 6000][tries - 1]);
          else fail(e);
        });
      })();
    });
  }
  function runner(ok, fail) {
    return new Proxy({}, { get: function (_, k) {
      if (k === 'withSuccessHandler') return function (f) { return runner(f, fail); };
      if (k === 'withFailureHandler') return function (f) { return runner(ok, f); };
      if (k === 'withUserObject') return function () { return runner(ok, fail); };
      return function () {
        var args = Array.prototype.slice.call(arguments);
        call(k, args).then(function (r) { if (ok) ok(r); }, function (e) { if (fail) fail(e); });
      };
    } });
  }
  window.google = { script: { run: runner(null, null) } };
  // the setup link opened while the app is already open: keep the key and start again
  window.addEventListener('hashchange', function () { if (/[#&](k|api)=/.test(location.hash)) location.reload(); });

  if (!KEY) {
    document.addEventListener('DOMContentLoaded', function () {
      var d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;z-index:99998;background:#16202B;color:#E9EDF0;font:15px Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:30px;text-align:center;line-height:1.6';
      d.innerHTML = '<div><b style="letter-spacing:2px">AMMORACK</b><br><br>This device has no key yet.<br>Open the setup link from the email "Ammorack app setup" on this device.</div>';
      document.body.appendChild(d);
    });
  }
})();
