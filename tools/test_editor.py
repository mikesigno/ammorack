# Test for 1.31 description text editor: python3 tools/test_editor.py <repo folder> (Chrome at /usr/bin/google-chrome)
import json, threading, http.server, functools, sys
from playwright.sync_api import sync_playwright
REPO = sys.argv[1]
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8770), functools.partial(http.server.SimpleHTTPRequestHandler, directory=REPO))
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
desc = "**Channel 1:** [green]Good.[/green] THD+N -85 dB.\n\n**Channel 2:** [red]**Faulty.**[/red] Distorted.\n\n- Ch 3: list item [i]note[/i] [u]under[/u]\n\nLink [Mouser](https://www.mouser.com/x) and a_b_c part\n\nChannel 7: Faulty. Quiet, and switching the EQ in mutes the signal."
data = {'lists': [{'list_id': 'L1', 'name': 'Work - Workshop', 'order': 1}],
        'cards': [{'card_id': 'C1', 'list_id': 'L1', 'title': 'Neve console', 'order': 1, 'labels': '', 'description': desc}],
        'checklist': [], 'attachments': [], 'comments': [], 'activity': [], 'models': [], 'parts': [], 'categories': [], 'carts': [], 'settings': []}
def api(r):
    fn = json.loads(r.request.post_data)['fn']
    r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'r': data if fn == 'getData' else 'S' if fn == 'getStamp' else True}))
ok = True
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = br.new_page(viewport={'width': 1400, 'height': 860})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('https://script.google.com/**', api)
    pg.goto('http://127.0.0.1:8770/#k=test'); pg.wait_for_timeout(2500)
    pg.click('.card[data-id="C1"]'); pg.wait_for_timeout(500)
    pg.click('[data-act=editdesc]'); pg.wait_for_timeout(400)
    rt = pg.evaluate("edText(document.getElementById('f-desc'))")
    print('1) round trip unchanged:', rt == desc); ok &= rt == desc
    if rt != desc: print(repr(rt))
    # select "Faulty. Quiet, and switching the EQ in mutes the signal." in last line, make red + bold
    pg.evaluate("""(()=>{const ed=document.getElementById('f-desc');const d=[...ed.children].pop();const t=d.firstChild;const i=t.nodeValue.indexOf('Faulty');const r=document.createRange();r.setStart(t,i);r.setEnd(t,t.nodeValue.length);const s=getSelection();s.removeAllRanges();s.addRange(r);})()""")
    pg.click('#fmtbar [data-k=red]'); pg.click('#fmtbar [data-k=bold]'); pg.wait_for_timeout(100)
    last = pg.evaluate("edText(document.getElementById('f-desc'))").split('\n')[-1]
    print('2) red+bold:', repr(last)); ok &= last == 'Channel 7: [red]**Faulty. Quiet, and switching the EQ in mutes the signal.**[/red]'
    print('   B key shows on:', pg.evaluate("document.querySelector('#fmtbar [data-k=bold]').classList.contains('on')"))
    pg.screenshot(path='/tmp/t/ed_edit.png', clip={'x': 180, 'y': 20, 'width': 1040, 'height': 700})
    # type a new line with ctrl+b, then a bullet
    pg.keyboard.press('End'); pg.keyboard.press('Enter'); pg.click('#fmtbar [data-k=plain]'); pg.click('#fmtbar [data-k=bold]')
    pg.keyboard.type('Channel 8: ok'); pg.click('#fmtbar [data-k=list]'); pg.wait_for_timeout(100)
    t = pg.evaluate("edText(document.getElementById('f-desc'))").split('\n')[-1]; print('3) new typed list line:', repr(t))
    pg.click('#fmtbar [data-k=list]'); t = pg.evaluate("edText(document.getElementById('f-desc'))").split('\n')[-1]; print('   list off:', repr(t))
    # paste html as plain
    pg.evaluate("""(()=>{const dt=new DataTransfer();dt.setData('text/html','<b style=color:red>X</b>');dt.setData('text/plain',' pasted');document.getElementById('f-desc').dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}))})()""")
    t = pg.evaluate("edText(document.getElementById('f-desc'))").split('\n')[-1]; print('4) paste plain:', repr(t))
    pg.click('[data-act=savedesc]'); pg.wait_for_timeout(400)
    print('5) saved html last lines:', pg.evaluate("[...document.querySelectorAll('.cdesc')].map(d=>d.innerHTML.split('\\n').slice(-3).join(' | '))[0]"))
    pg.screenshot(path='/tmp/t/ed_view.png', clip={'x': 180, 'y': 20, 'width': 1040, 'height': 700})
    # empty description, new text
    pg.close()
    pg = br.new_page(viewport={'width': 390, 'height': 800}, has_touch=True, is_mobile=True)
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.route('https://script.google.com/**', api)
    pg.goto('http://127.0.0.1:8770/#k=test'); pg.wait_for_timeout(2500)
    pg.click('.card[data-id="C1"]'); pg.wait_for_timeout(500); pg.click('[data-act=editdesc]'); pg.wait_for_timeout(400)
    pg.screenshot(path='/tmp/t/ed_phone.png')
    print('errors', errs[:5], 'ALL OK' if ok else 'FAIL'); br.close()
srv.shutdown()
