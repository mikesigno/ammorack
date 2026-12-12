# Test for 1.29 description editor + comment order: python3 tools/test_desc.py <repo folder> (Chrome at /usr/bin/google-chrome)
import json, threading, http.server, functools, sys
from playwright.sync_api import sync_playwright
REPO = sys.argv[1]
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8767), functools.partial(http.server.SimpleHTTPRequestHandler, directory=REPO))
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
long = "\n\n".join("Channel %d: Good. THD+N -85 dB. EQ, filters and mic mode work." % i for i in range(1, 31))
data = {'lists': [{'list_id': 'L1', 'name': 'Work - Workshop', 'order': 1}],
        'cards': [{'card_id': 'C1', 'list_id': 'L1', 'title': 'Neve console', 'order': 1, 'labels': '', 'description': "\n\n".join(long.split("\n\n")[:4])},
                  {'card_id': 'C2', 'list_id': 'L1', 'title': 'Long one', 'order': 2, 'labels': '', 'description': long}],
        'checklist': [], 'attachments': [],
        'comments': [{'comment_id': 'm1', 'card_id': 'C1', 'date': '2026-12-12 18:29', 'text': 'FIRST (older)'},
                     {'comment_id': 'm2', 'card_id': 'C1', 'date': '2026-12-12 18:29', 'text': 'SECOND (newer)'},
                     {'comment_id': 'm0', 'card_id': 'C1', 'date': '2026-12-10 09:00', 'text': 'OLDEST'}],
        'activity': [], 'models': [], 'parts': [], 'categories': [], 'carts': [], 'settings': []}
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name, vp in [('desk', {'width': 1500, 'height': 900}), ('phone', {'width': 390, 'height': 800})]:
        pg = br.new_page(viewport=vp)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('https://script.google.com/**', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'r': (data if json.loads(r.request.post_data)['fn'] == 'getData' else 'S')})))
        pg.goto('http://127.0.0.1:8767/#k=test'); pg.wait_for_timeout(2500)
        for cid in ['C1', 'C2']:
            pg.click('.card[data-id="%s"]' % cid); pg.wait_for_timeout(600)
            if cid == 'C1': print(name, 'feed order', pg.evaluate("[...document.querySelectorAll('.cright .cmt .desc')].map(d=>d.textContent)"))
            pg.click('[data-act=editdesc]'); pg.wait_for_timeout(400)
            info = pg.evaluate("(()=>{const t=document.getElementById('f-desc'),b=document.getElementById('drb'),dr=b.closest('.dr');return {h:t.clientHeight,sh:t.scrollHeight,tbottom:Math.round(t.getBoundingClientRect().bottom),drbottom:Math.round(dr.getBoundingClientRect().bottom),win:innerHeight,bdscroll:b.scrollHeight>b.clientHeight}})()")
            print(name, cid, info)
            pg.screenshot(path='/tmp/t/%s_%s.png' % (name, cid))
            pg.keyboard.type('x'); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
            pg.evaluate("closePanel && closePanel()"); pg.wait_for_timeout(300)
        print('errors', errs[:5]); pg.close()
    br.close()
srv.shutdown()
