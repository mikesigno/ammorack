#!/usr/bin/env python3
"""Build the Ammorack app (PWA) folder from the same page files the Apps Script page uses.
   python3 build_app.py <Index_shell.html> <app.js> <src folder> <out folder> <API address>
   Index.html (CSS + markup) and app.js are the single source for both the Apps Script page and the app."""
import sys, os, re, shutil, time, json
idx, appjs, src, out, api = sys.argv[1:6]
html = open(idx, encoding='utf-8').read()
code = open(appjs, encoding='utf-8').read()
ver = re.search(r"PAGE_VERSION = '([^']+)'", code).group(1)
stamp = time.strftime('%Y%m%d%H%M%S')
# 1) links open in a new tab, not in place of the app; app files in <head>
html = html.replace('<base target="_top">', '<base target="_blank">')
html = html.replace('<title>Ammorack</title>', '''<title>Ammorack</title>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#2F4459">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="mobile-web-app-capable" content="yes">''')
# 2) the loader (fetch app.js through Apps Script) becomes plain script tags
a = html.index('<script>\n// ================================================================ loader')
b = html.index('</script>', a) + len('</script>')
loader = '''<script>
window.AMMO_T = { t0: performance.now(), srv: null, js: 'app', jsMs: 0 };
function showErr(t) {
  var d = document.getElementById('loaderr');
  if (!d) { d = document.createElement('div'); d.id = 'loaderr';
    d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#F23B2F;color:#fff;font:13px Arial,sans-serif;padding:6px 10px;white-space:pre-wrap';
    document.body.appendChild(d); }
  d.textContent += (d.textContent ? '\\n' : '') + t;
}
window.addEventListener('error', function (e) { showErr('Error: ' + e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')); });
window.addEventListener('unhandledrejection', function (e) { showErr('Error: ' + (e.reason && e.reason.message ? e.reason.message : e.reason)); });
</script>
<script src="api.js?v=%(s)s"></script>
<script src="app.js?v=%(s)s"></script>
<script>
// page 1.32: look for a new version when the app comes back into view and every 10 minutes; when one is
// installed, the page reloads itself to it (as soon as nothing is being typed or saved)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
    var up = function () { reg.update().catch(function () {}); };
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') up(); });
    setInterval(up, 600000);
  }).catch(function () {});
  var hadSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!hadSW) { hadSW = true; return; }          // first install: the page is already the newest
    if (window.ammoReloadSoon) window.ammoReloadSoon(); else location.reload();
  });
}
</script>''' % {'s': stamp}
html = html[:a] + loader + html[b:]
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(html)
open(os.path.join(out, 'app.js'), 'w', encoding='utf-8').write(code)
open(os.path.join(out, 'api.js'), 'w', encoding='utf-8').write(open(os.path.join(src, 'api.js'), encoding='utf-8').read().replace('__API_URL__', api))
open(os.path.join(out, 'sw.js'), 'w', encoding='utf-8').write(open(os.path.join(src, 'sw.js'), encoding='utf-8').read().replace('__VER__', ver + '-' + stamp))
for f in ('manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'icon-96.png'):
    shutil.copy(os.path.join(src, f), os.path.join(out, f))
print('built', out, 'page', ver, 'cache', ver + '-' + stamp)
