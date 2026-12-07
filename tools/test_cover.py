# Test for 1.27 sharp covers: python3 tools/test_cover.py <repo folder> (fake Code.gs answers through page.route)
import json, base64, io, threading, http.server, functools, sys
from playwright.sync_api import sync_playwright
REPO = sys.argv[1]
# a 3000x850 test picture (PNG made by Chrome itself below), plus an old 640 px cover
calls = []
def png_dataurl(pg, w, h):
    return pg.evaluate(f"""() => {{ const c=document.createElement('canvas'); c.width={w}; c.height={h}; const g=c.getContext('2d');
      for (let i=0;i<{w};i+=10){{ g.fillStyle=i%20?'#c90':'#222'; g.fillRect(i,0,10,{h}); }} return c.toDataURL('image/png'); }}""")
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8766), functools.partial(http.server.SimpleHTTPRequestHandler, directory=REPO))
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = br.new_page(viewport={'width': 1500, 'height': 900}, device_scale_factor=2)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('about:blank'); BIG = png_dataurl(pg, 3000, 850); OLD = png_dataurl(pg, 640, 181)
    pics = {'orig1': BIG, 'cov_old': OLD}
    data = {'lists': [{'list_id': 'L1', 'name': 'Dalcon', 'order': 1}],
            'cards': [{'card_id': 'C1', 'list_id': 'L1', 'title': 'Dalcon Systems', 'order': 1, 'cover_id': 'cov_old', 'labels': ''}],
            'attachments': [{'att_id': 'A1', 'card_id': 'C1', 'name': 'dalcon.png', 'kind': 'image/png', 'file_id': 'orig1', 'url': '', 'date': ''}],
            'checklist': [], 'comments': [], 'activity': [], 'models': [], 'parts': [], 'categories': [], 'carts': [], 'settings': []}
    n = [0]
    def api(route):
        req = json.loads(route.request.post_data); fn, a = req['fn'], req.get('args', []); calls.append(fn)
        r = True
        if fn == 'getData': r = data
        elif fn == 'getStamp': r = 'S'
        elif fn == 'getPictures': r = {i: pics.get(i, '') for i in a[0]}
        elif fn == 'saveCover':
            n[0] += 1; nid = 'cov_new%d' % n[0]; pics[nid] = a[1]; data['cards'][0]['cover_id'] = nid; r = nid
        route.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'r': r}))
    pg.route('https://script.google.com/**', api)
    pg.goto('http://127.0.0.1:8766/#k=test'); pg.wait_for_timeout(2500)
    print('version', pg.evaluate('PAGE_VERSION'), 'cards', pg.evaluate("document.querySelectorAll('.card[data-id]').length"))
    pg.click('.card[data-id="C1"]'); pg.wait_for_timeout(4000)
    w = pg.evaluate("(() => { const i=document.querySelector('.mcov img'); return i && [i.naturalWidth, i.naturalHeight]; })()")
    print('1) old cover upgraded on open: saveCover calls', calls.count('saveCover'), '| cover in window now', w)
    pg.screenshot(path='/tmp/t/after.png', clip={'x': 0, 'y': 0, 'width': 1500, 'height': 450})
    # reopen: no second upgrade
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500); pg.click('.card[data-id="C1"]'); pg.wait_for_timeout(2000)
    print('2) reopen: saveCover calls still', calls.count('saveCover'))
    # picking COVER by hand makes a 1600 px copy
    pg.evaluate("document.querySelector('[data-act=attcover]').click()"); pg.wait_for_timeout(3000)
    w = pg.evaluate("(() => { const i=document.querySelector('.mcov img'); return i && [i.naturalWidth, i.naturalHeight]; })()")
    print('3) COVER key: saveCover calls', calls.count('saveCover'), '| size', w, '| KB', round(len(pics['cov_new%d' % n[0]]) / 1024))
    print('errors', errs[:5]); br.close()
srv.shutdown()
