# Test for 1.30 description formatting: python3 tools/test_fmt.py <repo folder> (Chrome at /usr/bin/google-chrome)
import json, threading, http.server, functools, sys
from playwright.sync_api import sync_playwright
REPO = sys.argv[1]
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8768), functools.partial(http.server.SimpleHTTPRequestHandler, directory=REPO))
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
desc = "Channel 1: Good. THD+N -85 dB.\n\nChannel 2: Faulty. Distorted.\n\n- Ch 3: list item\n\nChannel 4: **bold** word"
data = {'lists': [{'list_id': 'L1', 'name': 'Work - Workshop', 'order': 1}],
        'cards': [{'card_id': 'C1', 'list_id': 'L1', 'title': 'Neve console', 'order': 1, 'labels': '', 'description': desc}],
        'checklist': [], 'attachments': [], 'comments': [], 'activity': [], 'models': [], 'parts': [], 'categories': [], 'carts': [], 'settings': []}
saves = []
def api(r):
    q = json.loads(r.request.post_data); fn = q['fn']
    if fn == 'updateCard': saves.append(q['args'][1].get('description'))
    r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'r': data if fn == 'getData' else 'S' if fn == 'getStamp' else True}))
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = br.new_page(viewport={'width': 1500, 'height': 900})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('https://script.google.com/**', api)
    pg.goto('http://127.0.0.1:8768/#k=test'); pg.wait_for_timeout(2500)
    pg.click('.card[data-id="C1"]'); pg.wait_for_timeout(600)
    D = lambda: pg.evaluate("S.cards[0].description")
    pg.click('.dl:nth-child(3) [data-c=red]'); pg.wait_for_timeout(300)
    print('red line 2:', repr(D().split('\n')[2]))
    pg.click('.dl:nth-child(1) [data-c=green]'); pg.wait_for_timeout(300)
    pg.click('.dl:nth-child(5) [data-c=blue]'); pg.wait_for_timeout(300)
    print('green 1, blue list:', repr(D().split('\n')[0]), repr(D().split('\n')[4]))
    print('editor open?', pg.evaluate("!!document.getElementById('f-desc')"))
    pg.click('.dl:nth-child(3) [data-c=green]'); pg.wait_for_timeout(300); print('red->green:', repr(D().split('\n')[2]))
    pg.click('.dl:nth-child(3) [data-c=green]'); pg.wait_for_timeout(300); print('cleared:', repr(D().split('\n')[2]))
    print('rendered list bullet:', pg.evaluate("document.querySelectorAll('.cdesc .dt')[2].innerHTML"))
    pg.screenshot(path='/tmp/t/fmt_view.png', clip={'x': 230, 'y': 30, 'width': 1040, 'height': 450})
    # editor buttons
    pg.click('[data-act=editdesc]'); pg.wait_for_timeout(400)
    pg.evaluate("(()=>{const t=document.getElementById('f-desc');const i=t.value.indexOf('Faulty');t.focus();t.setSelectionRange(i,i+6)})()")
    pg.click('[data-act=dfmt][data-k=bold]'); pg.wait_for_timeout(100)
    pg.click('[data-act=dfmt][data-k=red]'); pg.wait_for_timeout(100)
    print('editor line 2:', repr(pg.evaluate("document.getElementById('f-desc').value").split('\n')[2]))
    pg.keyboard.press('Control+b'); pg.wait_for_timeout(100)
    print('ctrl+b toggled:', repr(pg.evaluate("document.getElementById('f-desc').value").split('\n')[2]))
    pg.screenshot(path='/tmp/t/fmt_edit.png', clip={'x': 230, 'y': 30, 'width': 1040, 'height': 450})
    pg.click('[data-act=savedesc]'); pg.wait_for_timeout(400)
    print('saved:', repr(D().split('\n')[2]), '| saves sent', len(saves))
    print('html line 2:', pg.evaluate("document.querySelectorAll('.cdesc .dt')[1].innerHTML"))
    pg.close()
    pg = br.new_page(viewport={'width': 390, 'height': 800}, has_touch=True, is_mobile=True)
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.route('https://script.google.com/**', api)
    pg.goto('http://127.0.0.1:8768/#k=test'); pg.wait_for_timeout(2500)
    pg.click('.card[data-id="C1"]'); pg.wait_for_timeout(600); pg.screenshot(path='/tmp/t/fmt_phone.png')
    print('errors', errs[:5]); br.close()
srv.shutdown()
