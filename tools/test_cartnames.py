# Test for page 1.35 (names of cart lines). Self-contained: python3 tools/test_cartnames.py <repo folder>
# Google (Code.gs) and Mouser's Search API are faked; Mouser records have the field names of Mouser's own API description.
import json, sys, threading, http.server, functools
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
B = 'http://127.0.0.1:%d' % srv.server_port
M = 'https://www.mouser.co.uk/en/ProductDetail/'
line = lambda i, sup, pn, url, d='': {'line_id': i, 'supplier': sup, 'part_number': pn, 'description': d, 'qty': 3, 'url': url, 'project': ''}
D = {k: [] for k in 'lists cards checklist comments labels categories parts models attachments activity'.split()}
D.update(settings={}, loaded='', carts=[line('a', 'Mouser', 'www.mouser.co.uk', M + '587-345-120-524-201'), line('b', 'Mouser', 'TQ2-12V-3', M + 'Panasonic-Industry/TQ2-12V-3?qs=x%3D'),
    line('c', 'Mouser', '5001', M + 'Keystone-Electronics/5001'), line('n', 'Mouser', 'KEEP-1', M + 'X/KEEP-1', 'My own name')])
P = lambda mp, mf, pn, d: {'MouserPartNumber': mp, 'Manufacturer': mf, 'ManufacturerPartNumber': pn, 'Description': d}
PARTS = [P('587-345-120-524-201', 'EDAC', '345-120-524-201', 'Standard Card Edge Connectors 120P .100" x .200" GREEN'), P('769-TQ2-12V-3', 'Panasonic Industry', 'TQ2-12V-3', 'Low Signal Relays'),
    P('111-5001', 'Other Maker', '5001', 'WRONG PART'), P('534-5001', 'Keystone Electronics', '5001', 'Test Point Black'), P('1-ZZ', 'Maker', 'ZZ-10', 'Near match only')]
calls, mcalls = [], []
def google(rt):
    q = json.loads(rt.request.post_data); fn, a = q['fn'], q['args']; calls.append((fn, a)); r = True
    if fn == 'getData': r = D
    elif fn == 'getStamp': r = 'S1'
    elif fn == 'addToCart': D['carts'].append(dict(a[0]))
    elif fn == 'updateCart': next(l for l in D['carts'] if l['line_id'] == a[0]).update(a[1])
    elif fn == 'setSetting': D['settings'][a[0]] = a[1]
    elif fn == 'linkTitle': r = 'Access to this page has been denied.' if 'blocked' in a[0] else 'Nice product'
    rt.fulfill(json={'ok': True, 'r': r}, headers={'Access-Control-Allow-Origin': '*'})
def mouser(rt):
    H = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type'}
    if rt.request.method == 'OPTIONS': return rt.fulfill(status=200, headers=H)
    pn = json.loads(rt.request.post_data)['SearchByPartRequest']['mouserPartNumber']; mcalls.append(pn)
    if not rt.request.url.endswith('apiKey=good'): return rt.fulfill(json={'Errors': [{'Code': 'Invalid', 'ResourceKey': 'InvalidIdentifier', 'PropertyName': 'API Key'}], 'SearchResults': None}, headers=H)
    ps = [p for p in PARTS if pn[:4] in p['MouserPartNumber'] or pn[:4] in p['ManufacturerPartNumber']]
    rt.fulfill(json={'Errors': [], 'SearchResults': {'NumberOfResult': len(ps), 'Parts': ps}}, headers=H)
def ok(name, cond, info=''):
    print('PASS' if cond else 'FAIL', name, info); ok.bad += not cond
ok.bad = 0
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    cx = br.new_context(viewport={'width': 1300, 'height': 900}, service_workers='block'); errs = []
    cx.route('**/fakeapi', google); cx.route('https://api.mouser.com/**', mouser); cx.route('https://www.google.com/**', lambda r: r.abort())
    pg = cx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    ans = ['bad']; pg.on('dialog', lambda d: d.accept(ans[0]))
    pg.goto(B + '/index.html?view=carts#k=key&api=' + B + '/fakeapi'); pg.wait_for_timeout(1800)
    L = lambda i: next(l for l in D['carts'] if l['line_id'] == i)
    toast = lambda: pg.evaluate("document.body.innerText")
    ok('no key: the number comes from the link', L('a')['part_number'] == '587-345-120-524-201', L('a')['part_number'])
    ok('no key: Mouser is not asked', not mcalls)
    pg.click('[data-act="ca-open"][data-s="Mouser"]'); pg.wait_for_timeout(200)
    pg.click('[data-act="ca-mkey"]'); pg.wait_for_timeout(500)
    ok('wrong key refused, not saved', 'mouser_key' not in D['settings'] and 'Mouser refused this key' in toast())
    if len(sys.argv) > 2: pg.screenshot(path=sys.argv[2] + '/before.png')
    ans[0] = 'good'; pg.click('[data-act="ca-mkey"]'); pg.wait_for_timeout(1500)
    ok('key saved', D['settings'].get('mouser_key') == 'good')
    ok('EDAC line', L('a')['description'].startswith('EDAC Standard Card Edge') and L('a')['part_number'] == '345-120-524-201', L('a'))
    ok('relay line', L('b')['description'] == 'Panasonic Industry Low Signal Relays', L('b')['description'])
    ok('same number, two makers: the one in the link', L('c')['description'].startswith('Keystone'), L('c')['description'])
    ok('own name kept', L('n')['description'] == 'My own name')
    ok('key button gone', pg.locator('[data-act="ca-mkey"]').count() == 0)
    if len(sys.argv) > 2: pg.screenshot(path=sys.argv[2] + '/after.png')
    def add(u):
        if not pg.locator('#ca-u').count(): pg.click('[data-act="ca-open"][data-s="Mouser"]')
        pg.fill('#ca-u', u); pg.click('[data-act="ca-add"]'); pg.wait_for_timeout(900); return D['carts'][-1]
    ok('new Mouser link named', add(M + '769-TQ2-12V-3')['description'] == 'Panasonic Industry Low Signal Relays')
    ok('near match gives no wrong name', add(M + 'Maker/ZZ-1')['description'] == '')
    n = len(D['carts']); add('https://shop.example/a/one.html'); x = add('https://shop.example/a/two.html')
    ok('two links of one shop stay two lines', len(D['carts']) == n + 2 and x['part_number'] == 'two', x)
    ok('other shop named by Code.gs', x['description'] == 'Nice product')
    ok('a refusal page is not a name', add('https://shop.example/blocked')['description'] == '')
    ok('no page errors', not errs, errs)
sys.exit(1 if ok.bad else 0)
