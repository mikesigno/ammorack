# Fake Code.gs for tools/test_sync.py: serves the repo folder and answers the app API on port 8777. /ctl?add=N adds a card "from another device", /ctl?fail=1 makes Google fail, /ctl?slowAdd=35 makes addCard answer late.
import json, sys, http.server, copy, time, threading
ROOT = sys.argv[1]
DATA = {'lists':[{'list_id':'inbox','name':'Inbox','order':1},{'list_id':'L2','name':'Today','order':2}],
 'cards':[{'card_id':'k1','list_id':'L2','title':'Message Violetta','description':'','labels':'','order':1,'due':'','email':''},
          {'card_id':'k2','list_id':'inbox','title':'Old card','description':'','labels':'','order':1,'due':'','email':''}],
 'checklist':[],'comments':[],'labels':[],'categories':[],'parts':[],'models':[],'carts':[],'attachments':[],'activity':[],'settings':{},'loaded':''}
S = {'gen':0, 'calls':[], 'fail':False, 'slowAdd':0, 'slowData':0}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**k): super().__init__(*a,directory=ROOT,**k)
    def log_message(self,*a): pass
    def do_GET(self):
        if self.path.startswith('/ctl'):
            q = self.path.split('?',1)[1]; k,v = q.split('=')
            if k=='add': DATA['cards'].append({'card_id':'x'+v,'list_id':'L2','title':'From phone '+v,'description':'','labels':'','order':9,'due':'','email':''}); S['gen']+=1
            elif k=='count':
                pass
            else: S[k] = int(v) if v.isdigit() else (v=='1')
            b=json.dumps({'calls':S['calls'][-30:],'cards':[c['title'] for c in DATA['cards']],'gen':S['gen']}).encode()
            self.send_response(200); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b); return
        return super().do_GET()
    def do_POST(self):
        n=int(self.headers.get('Content-Length',0)); req=json.loads(self.rfile.read(n)); fn=req['fn']; a=req.get('args',[])
        S['calls'].append(fn)
        if S['fail'] and fn!='getStamp': self.send_response(503); self.end_headers(); return
        if S['fail']: self.send_response(503); self.end_headers(); return
        r=True
        if fn=='getData':
            if S['slowData']: time.sleep(S['slowData'])
            r=copy.deepcopy(DATA)
        elif fn=='getStamp': r='S%d'%S['gen']
        elif fn=='addCard':
            DATA['cards'].append(a[0]); S['gen']+=1; r=a[0]
            if S['slowAdd']: time.sleep(S['slowAdd'])
        elif fn=='updateCard':
            for c in DATA['cards']:
                if c['card_id']==a[0]: c.update(a[1])
            S['gen']+=1
        else: S['gen']+=1
        b=json.dumps({'ok':True,'r':r}).encode()
        self.send_response(200); self.send_header('Content-Type','application/json'); self.send_header('Access-Control-Allow-Origin','*'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b)
http.server.ThreadingHTTPServer(('127.0.0.1',8777),H).serve_forever()
