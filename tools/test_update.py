# Test for 1.32 self-update: copy the repo to a temp folder (it edits app.js/sw.js there), then: python3 tools/test_update.py <temp folder>
import json, threading, http.server, functools, sys, re, time
from playwright.sync_api import sync_playwright
D = sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Cache-Control', 'max-age=600'); super().end_headers()   # like GitHub Pages
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8771), functools.partial(H, directory=D))
threading.Thread(target=srv.serve_forever, daemon=True).start()
data = {'lists': [{'list_id': 'L1', 'name': 'Tomorrow', 'order': 1}], 'cards': [{'card_id': 'C1', 'list_id': 'L1', 'title': 'A', 'order': 1, 'labels': ''}],
        'checklist': [], 'attachments': [], 'comments': [], 'activity': [], 'models': [], 'parts': [], 'categories': [], 'carts': [], 'settings': []}
stamp = ['S1']
def api(r):
    fn = json.loads(r.request.post_data)['fn']
    r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'r': data if fn == 'getData' else stamp[0] if fn == 'getStamp' else True}))
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx = br.new_context(viewport={'width': 390, 'height': 800}); ctx.route('https://script.google.com/**', api)
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8771/#k=test'); pg.wait_for_timeout(3000)
    print('1) version', pg.evaluate('PAGE_VERSION'), '| SW controls:', pg.evaluate('!!navigator.serviceWorker.controller'))
    # card removed on another device, add-card box open
    pg.evaluate("document.querySelector('[data-act=addcard], .addcard, .key.add') && 0")
    data['cards'] = []; stamp[0] = 'S2'; pg.wait_for_timeout(6000)
    print('2) removed card gone after change:', pg.evaluate("document.querySelectorAll('.card[data-id]').length") == 0)
    # publish a new version
    for f in ['app.js', 'sw.js']:
        s = open(f'{D}/{f}').read()
        s = s.replace("PAGE_VERSION = '1.32'", "PAGE_VERSION = '9.99'").replace('ammo-1.32-20261213114500', 'ammo-9.99-x')
        open(f'{D}/{f}', 'w').write(s)
    pg.evaluate("Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'))")
    v = None
    for i in range(20):
        pg.wait_for_timeout(1000)
        try: v = pg.evaluate('PAGE_VERSION')
        except Exception: continue
        if v == '9.99': break
    print('3) after publish, page reloaded itself to:', v, 'in ~%d s' % (i + 1))
    pg2 = ctx.new_page(); pg2.goto('http://127.0.0.1:8771/#k=test'); pg2.wait_for_timeout(2000)
    print('4) a fresh open shows:', pg2.evaluate('PAGE_VERSION'))
    print('errors', errs[:5]); br.close()
srv.shutdown()
