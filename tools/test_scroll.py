# Test for 1.33: actions on an open card keep the card window and the board where they were (phone size).
# python3 tools/test_scroll.py <repo folder>   (Chrome at /usr/bin/google-chrome)
import json, threading, http.server, functools, sys
from playwright.sync_api import sync_playwright
REPO = sys.argv[1]
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8769), functools.partial(http.server.SimpleHTTPRequestHandler, directory=REPO))
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
long = "\n\n".join("Channel %d: Good. THD+N -85 dB." % i for i in range(1, 25))
data = {'lists': [{'list_id': 'L1', 'name': 'Work', 'order': 1}, {'list_id': 'L2', 'name': 'Other', 'order': 2}],
        'cards': [{'card_id': 'C%d' % i, 'list_id': 'L1', 'title': 'Card %d' % i, 'order': i, 'labels': '', 'description': long if i == 1 else ''} for i in range(1, 30)],
        'checklist': [{'item_id': 'i%d' % k, 'card_id': 'C1', 'text': 'item %d' % k, 'done': False, 'order': k, 'checklist': ''} for k in range(12)],
        'attachments': [], 'comments': [{'comment_id': 'm%d' % k, 'card_id': 'C1', 'date': '2026-12-1%d 10:00' % (k % 9), 'text': 'comment %d' % k} for k in range(10)],
        'activity': [], 'models': [], 'parts': [], 'categories': [], 'carts': [],
        'settings': {'labels': json.dumps([{'name': 'Urgent', 'color': '#F23B2F'}, {'name': 'Waiting', 'color': '#F2B246'}, {'name': 'Bench', 'color': '#6A839B'}])}}
n = [0]
def handle(r):
    fn = json.loads(r.request.post_data)['fn']; n[0] += 1
    # every write changes the Sheet a little (as Google does), so the page draws the new board while the card is open
    if fn not in ('getData', 'getStamp'): data['activity'].append({'act_id': 'x%d' % n[0], 'card_id': 'C1', 'date': '2026-12-15 10:00', 'text': 'srv %d' % n[0]})
    r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'r': data if fn == 'getData' else 'S%d' % n[0]}))
POS = "[document.getElementById('drb').scrollTop, document.querySelector('.cards').scrollTop]"
bad = []
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = br.new_context(viewport={'width': 390, 'height': 760}, is_mobile=True, has_touch=True).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('https://script.google.com/**', handle)
    pg.goto('http://127.0.0.1:8769/#k=test'); pg.wait_for_timeout(2500)
    pg.evaluate("document.querySelector('.cards').scrollTop = 200"); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('.card[data-id=C1]').click()"); pg.wait_for_timeout(600)
    def act(name, top, js):
        pg.evaluate("document.getElementById('drb').scrollTop = %d" % top); pg.wait_for_timeout(300)
        b = pg.evaluate(POS); pg.evaluate(js); pg.wait_for_timeout(5000)   # the save, the check and the new board
        a = pg.evaluate(POS); ok = all(abs(x - y) <= 1 for x, y in zip(a, b))
        print(name, 'before', b, 'after', a, 'OK' if ok else 'MOVED')
        if not ok: bad.append(name)
    act('label', 40, "document.querySelector('#cd-labs .lchip').click()")
    act('tick', 700, "document.querySelector('#drb .ci [data-act]').click()")
    act('move', 300, "document.querySelector('[data-act=cd-list]').click(); document.querySelector('[data-act=cd-listto][data-l=L2]').click()")
    act('label again', 900, "document.querySelector('#cd-labs .lchip').click()")
    pg.evaluate("closePanel()"); pg.evaluate("document.querySelector('.card[data-id=C3]').click()"); pg.wait_for_timeout(500)
    t = pg.evaluate("document.getElementById('drb').scrollTop"); print('other card opens at top', t)
    if t: bad.append('other card')
    print('errors', errs[:5]); br.close()
srv.shutdown()
print('FAIL' if bad or errs else 'PASS', bad)
