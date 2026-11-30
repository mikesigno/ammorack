# local test server: serves the built app at /ammorack/ and a fake Code.gs API at /api (same answers shape as doPost)
import json, sys, http.server, threading, copy
sys.path.insert(0, '/home/claude/t')
REAL = json.loads(open('/home/claude/pwa/fake_data.json').read())
KEY = 'testkey123'
DATA = copy.deepcopy(REAL); STATE = {'writes': 0, 'calls': []}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory='/home/claude/pwa/out', **k)
    def log_message(self, *a): pass
    def do_POST(self):
        if self.path != '/api': self.send_error(404); return
        n = int(self.headers.get('Content-Length', 0)); req = json.loads(self.rfile.read(n))
        STATE['calls'].append(req.get('fn'))
        if req.get('key') != KEY: out = {'ok': False, 'error': 'Wrong or missing key.'}
        else:
            fn, a = req['fn'], req.get('args', [])
            r = None
            if fn == 'getData': r = copy.deepcopy(DATA)
            elif fn == 'getStamp': r = 'S%d' % STATE['writes']
            elif fn == 'updateCard':
                for c in DATA['cards']:
                    if c['card_id'] == a[0]: c.update(a[1])
                STATE['writes'] += 1; r = True
            elif fn == 'addCard': DATA['cards'].append(a[0]); STATE['writes'] += 1; r = a[0]
            else: STATE['writes'] += 1; r = True
            out = {'ok': True, 'r': r}
        b = json.dumps(out).encode()
        self.send_response(200); self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8765), H)
if __name__ == '__main__': srv.serve_forever()
