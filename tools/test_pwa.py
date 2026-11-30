import threading, time, json, sys
sys.argv=['x']; exec(open('/home/claude/pwa/fake_server.py').read().replace("if __name__ == '__main__': srv.serve_forever()",""))
threading.Thread(target=srv.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch(); ctx=br.new_context(viewport={'width':390,'height':844}, has_touch=True, is_mobile=True)
    pg=ctx.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type=='error' and errs.append(m.text))
    pg.goto('http://127.0.0.1:8765/ammorack/'); pg.wait_for_timeout(1200)
    print('1) no key: setup screen shown:', 'no key yet' in pg.inner_text('body'))
    pg.goto('http://127.0.0.1:8765/ammorack/#k=testkey123'); pg.wait_for_timeout(2500)
    print('2) with key: cards', pg.evaluate("document.querySelectorAll('.card[data-id]').length"), '| hash removed:', pg.evaluate("location.hash===''"), '| version', pg.evaluate("PAGE_VERSION"))
    print('   service worker active:', pg.evaluate("navigator.serviceWorker.controller ? 'yes' : 'not yet'"))
    pg.wait_for_timeout(1500); pg.reload(); pg.wait_for_timeout(1500)
    print('   after reload, controlled by service worker:', pg.evaluate("!!navigator.serviceWorker.controller"))
    pg.tap('.card[data-id="6aee4a027414904af8a0df4a"] .ok'); pg.wait_for_timeout(800)
    print('3) tick sent to the API:', [c for c in STATE['calls'] if c not in ('getStamp',)][-3:], '| server card complete:', [c.get('complete') for c in DATA['cards'] if c['card_id']=='6aee4a027414904af8a0df4a'])
    # 4) no signal: the app still opens from the device, with the last board
    ctx.set_offline(True); pg.reload(); pg.wait_for_timeout(2500)
    print('4) offline open: cards', pg.evaluate("document.querySelectorAll('.card[data-id]').length"), '| state', pg.evaluate("document.getElementById('state').textContent"))
    ctx.set_offline(False)
    # 5) shortcut: new card
    pg.goto('http://127.0.0.1:8765/ammorack/?new=1'); pg.wait_for_timeout(2000)
    print('5) ?new=1 opens the Inbox composer:', pg.evaluate("composer"), '| focused:', pg.evaluate("document.activeElement && document.activeElement.id"))
    m=json.loads(open('/home/claude/pwa/out/ammorack/manifest.webmanifest').read()); print('manifest ok:', m['name'], len(m['icons']), 'icons', len(m['shortcuts']), 'shortcuts')
    print('errors', errs[:5]); br.close()
srv.shutdown()
