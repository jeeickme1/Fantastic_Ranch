"""Family and birthday UI. Use the same APK-local origin as the other touch tests."""
import os
import tempfile
import threading
import zipfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    with zipfile.ZipFile("builds/Fantastic-Ranch-0.10.0.apk") as apk:
        apk.extractall(tmp)
    server = ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(Path(tmp)/'assets')))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM","/usr/bin/chromium"))
    p = b.new_page(is_mobile=True,has_touch=True,viewport=dict(width=390,height=844))
    errors=[]
    p.on("pageerror",lambda e: errors.append(str(e)))
    js=p.evaluate
    p.set_default_timeout(8000)
    p.goto(f"http://127.0.0.1:{server.server_port}/")

    def tap(name):
        root = p.locator('section') if p.locator('section').is_visible() else p
        root.get_by_role('button',name=name,exact=True).tap()

    def photo(name):
        if os.getenv("RANCH_PHOTOS"):
            js("Promise.all(Array.from(document.images).map(i=>i.decode()))")
            p.wait_for_timeout(200)
            p.screenshot(path=f'docs/{name}-0100.png')

    tap("Neues Spiel")
    tap("Maja wählen")
    tap("Hof")
    tap("Zum Pferdemarkt")
    p.locator(".duo").tap()
    assert p.locator("section .primary").is_disabled()
    tap("Dafür spare ich")
    assert js("s.horseGoal===5")
    js("s.money=10000;buy(s,false,2);render()")
    tap("Zum Pferdemarkt")
    p.locator(".duo").tap()
    photo("Familie")
    p.locator("section .primary").tap()
    assert js("h.id===6 && s.herd.length===4 && s.horseGoal==null")
    tap("Zu Pip")
    js("for(let i=0;i<5;i++)groom(h,i);h.mud=0;render()")
    photo("Pip")
    tap("Turnier")
    assert not p.locator('text=Üben · 0 Taler').count()
    js("begin(true)")
    assert js("!run")
    tap("Ausritt")
    tap("Als Hofauftrag wählen")
    tap("Zum Ausritt")
    tap("Gemeinsam los · 1 Zeitfenster")
    tap("Seitlich ruhig warten")
    tap("Die Hand beschnuppern lassen")
    tap("Zur Mutter gehen lassen")
    tap("160 Taler abholen")
    assert js("s.job && h.lifeDone && s.money===7610")
    tap("Mo · Tag 1")
    tap("Alterung pausieren")
    tap("Schließen")
    p.reload()
    tap("Weiterspielen")
    assert js("h.id===6 && s.agePaused")
    js("calendar()")
    tap("Alterung fortsetzen")
    js("""window.playDays=(count)=>{
        for(let i=0;i<count;i++){
            plannedPasture(s)
            for(const x of s.herd)for(let k=0;k<5;k++)groom(x,k)
            if(!s.job && earned(s))s.money+=160
            nextDay(s)
        }
        go('Stall')
    };playDays(6);plannedPasture(s);night()""")
    p.locator("section .primary").last.tap()
    assert p.locator('section h2').text_content()=="Alles Gute!"
    tap("Zum Stall")
    assert js("phase(h)===1 && h.ageDays===28")
    tap("Ausritt")
    assert "Halftergewöhnung" in p.locator("main").text_content()
    js("playDays(84)")
    assert js("phase(h)===2")
    js("playDays(392);buy(s,false,4);buy(s,false,5);for(let n of [2,3,4,7])buy(s,true,n);choose(3);diary(h.id)")
    assert js("h.id===6 && phase(h)===3")
    photo("Chronik")
    tap("Zu Pip")
    tap("Ausritt")
    assert "Seniorenspaziergang" in p.locator("main").text_content()
    js("pasture()")
    assert p.locator(".walker").count()==8
    for _ in range(10):
        assert js("""()=>{
            const nodes=Array.from(document.querySelectorAll('.walker'),el=>el.getBoundingClientRect())
            return nodes.every((r,i)=>nodes.slice(i+1).every(t=>
                r.right<=t.left || t.right<=r.left || r.bottom<=t.top || t.bottom<=r.top))
        }""")
        p.wait_for_timeout(180)
    assert not errors, errors
    print("Touch: purchase, savings, family, tasks, calendar pause, birthday, 4 stages, 8 horses OK")
    b.close()
    server.shutdown()
