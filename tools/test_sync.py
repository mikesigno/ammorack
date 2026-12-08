# Test for page 1.28 sync: start "python3 tools/fake_sync_server.py <repo folder>" first (port 8777), then run this.
import json, urllib.request, time
from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8777'
ctl=lambda q: json.loads(urllib.request.urlopen(B+'/ctl?'+q).read())
st=lambda pg: pg.evaluate("document.getElementById('state').textContent")
def wait_for(pg, js, ms=20000):
    t=time.time()
    while time.time()-t < ms/1000:
        if pg.evaluate(js): return round(time.time()-t,1)
        pg.wait_for_timeout(250)
    return None
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':390,'height':844}, has_touch=True, is_mobile=True)
    pg=ctx.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B+'/index.html#k=key&api='+B+'/api'); pg.wait_for_timeout(2500)
    print('version', pg.evaluate('PAGE_VERSION'), '| cards', pg.evaluate("document.querySelectorAll('.card[data-id]').length"), '| state', st(pg))
    # 1) add-card box open and idle: a card from another device still shows
    pg.tap('.col[data-list="L2"] [data-act="composer"]'); pg.wait_for_timeout(500)
    pg.fill('#newcard','half typed'); pg.evaluate("document.activeElement.blur()")
    ctl('add=1')
    s=wait_for(pg,"[...document.querySelectorAll('.card')].some(c=>c.textContent.includes('From phone 1'))")
    print('1) box open: other-device card seen after', s, 's | box still open:', pg.evaluate('composer'), '| typed text kept:', pg.evaluate("$('newcard').value"), '| state', st(pg))
    pg.fill('#newcard','')
    # 2) duplicate check
    pg.fill('#newcard','message  violetta'); pg.press('#newcard','Enter'); pg.wait_for_timeout(300)
    print('2) dup note:', pg.evaluate("(document.querySelector('.dupnote')||{}).innerText"))
    pg.press('#newcard','Enter'); pg.wait_for_timeout(1500)
    print('   Enter again adds it:', ctl('count=1')['cards'].count('message  violetta'), '| note gone:', pg.evaluate("!document.querySelector('.dupnote')"))
    # 3) no signal: write waits, survives a restart, goes out once
    ctx.set_offline(True)
    pg.fill('#newcard','Offline card'); pg.press('#newcard','Enter'); pg.wait_for_timeout(2000)
    print('3) offline add: state', st(pg), '| outbox on device', pg.evaluate("JSON.parse(localStorage.getItem('ammo-out')).map(j=>j.fn)"))
    pg.wait_for_timeout(1000); pg.close()
    ctx.set_offline(False)
    pg=ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B+'/index.html'); 
    s=wait_for(pg,"localStorage.getItem('ammo-out')==='[]' && [...document.querySelectorAll('.card')].some(c=>c.textContent.includes('Offline card'))")
    print('   reopened with signal: saved and shown after', s, 's | copies in Sheet:', ctl('count=1')['cards'].count('Offline card'), '| state', st(pg))
    # 4) Google slow: the add arrives but the answer is late (35 s) -> retry must not make a 2nd copy
    ctl('slowAdd=35')
    pg.tap('.col[data-list="L2"] [data-act="composer"]'); pg.fill('#newcard','Slow card'); pg.press('#newcard','Enter')
    pg.wait_for_timeout(32000); print('4) after 32 s: state', st(pg)); ctl('slowAdd=0')
    s=wait_for(pg,"pending===0", 90000)
    print('   outbox empty after', s, 's more | copies in Sheet:', ctl('count=1')['cards'].count('Slow card'), '| state', st(pg))
    # 5) Google down for reads: label says so, recovers alone
    ctl('fail=1'); pg.wait_for_timeout(9000); print('5) Google down: state', st(pg))
    ctl('fail=0'); ctl('add=2')
    s=wait_for(pg,"[...document.querySelectorAll('.card')].some(c=>c.textContent.includes('From phone 2'))", 70000)
    print('   back: new card seen after', s, 's | state', st(pg))
    print('errors', errs[:5]); br.close()
