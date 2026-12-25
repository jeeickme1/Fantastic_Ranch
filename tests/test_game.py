"""Run from the repo root after building. Test assets directly from the signed APK."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import zipfile
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    with zipfile.ZipFile("builds/Fantastic-Ranch-1.0.0.apk") as apk:
        for path in Path("src").rglob("*"):
            if path.is_file():
                assert path.read_bytes() == apk.read("assets/"+str(path.relative_to("src")))
        apk.extractall(tmp)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(Path(tmp)/"assets")))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM","/usr/bin/chromium"))
    p = b.new_page(is_mobile=True,has_touch=True)
    p.set_default_timeout(8000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    js = p.evaluate
    def tap(name):
        p.get_by_role("button", name=name, exact=True).first.tap()
    for width,height in [(320,568),(360,720),(390,844),(412,915)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.goto(f"http://127.0.0.1:{server.server_port}/")
        js("document.fonts.ready")
        tap("Neues Spiel")
        if p.locator(".starters").count():tap("Maja wählen")
        if p.locator("section").is_visible():tap("Hof behalten")
        if p.locator(".cover").count():tap("Weiterspielen")
        assert js("page==='Hof' && !s.built.length && document.querySelectorAll('.resident').length===2")
        tap('Zum Stall')
        js("Promise.all(Array.from(document.images).map(i=>i.decode()))")
        assert js("Array.from(document.images).every(i=>i.naturalWidth>0)")
        assert js("$('.view').scrollHeight <= $('.view').clientHeight + 1")
        assert js("$('.panel').scrollWidth <= innerWidth")
    tap("Mo · Tag 1")
    assert js("document.querySelectorAll('#week .event').length===2")
    tap("Schließen")
    tap("Füttern")
    tap("Wasser")
    tap("Bürsten")
    cdp = p.context.new_cdp_session(p)
    def swipe(x,y,dx,dy):
        # CDP can acknowledge touchEnd before Chromium delivers the last pointer events.
        js("""() => {
            window.swipeFinished = false
            window.addEventListener('pointerup', () => { window.swipeFinished = true },
                                    {capture:true, once:true})
        }""")
        for i in range(5):
            if i: p.wait_for_timeout(32)  # Space samples over a real swipe instead of a single frame.
            cdp.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',touchPoints=[dict(x=x+i*dx/4,y=y+i*dy/4)]))
        cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        p.wait_for_function("window.swipeFinished")
    def wipe(i):
        b=p.locator(f'.brush [data-i="{i}"]').bounding_box()
        swipe(b['x']+b['width']/2-16,b['y']+b['height']/2,33,0)
    # A tap and the wrong tool both leave the stain in place.
    p.touchscreen.tap(200,460)
    tap('Kamm')
    wipe(0)
    assert js('h.mud===7')
    for i,tool in enumerate(['Striegel','Kardätsche','Kamm']):
        tap(tool)
        wipe(i)
        assert not js(f'h.mud & {1<<i}')
        if i==0:
            tap('Schließen')
            tap('Bürsten')
            assert p.locator('.brush .stain').count()==2
    tap("Hufe")
    tap("Ausmisten")
    tap("Ausritt")
    tap("Alle auf die Weide · 0 Taler")
    assert js("document.querySelectorAll('.walker').length===2")
    before=js("$('.walker').style.left")
    p.wait_for_timeout(600)
    assert before!=js("$('.walker').style.left")
    tap("Bewegung anhalten")
    still=js("$('.walker').innerHTML")
    p.wait_for_timeout(150)
    assert still==js("$('.walker').innerHTML")
    tap("Fiete")
    assert "Fiete" in p.locator("#notice").text_content()
    tap("Hofauftrag · 160 Taler abholen")
    assert js("s.money===310 && h.mud===0 && h.trust===44")
    tap('Sonnenbach')
    tap('Ohne Halt losreiten')
    tap("Am Halfter führen")
    tap("Halt")
    tap("Weiter")
    tap("Mit Fiete voraus")
    tap("Zurück zum Stall")
    assert js("h.crossed && s.slots===1")
    tap("Tag beenden")
    p.locator("section .primary").last.tap()
    p.reload()
    assert js("s.money===270 && s.day===2 && h.crossed")
    tap("Weiterspielen")
    tap("Hof")
    tap('Selbsttränke')
    p.locator("section .primary").tap()
    assert js("s.money===20 && h.care[1]")
    assert js("!buy(s,1,3)")
    js("s.money=3000")
    assert js("!buy(s,1,3) && buy(s,0,2) && !buy(s,0,2) && buy(s,1,3)")
    js("choose(0)")
    tap("Füttern")
    tap("Hufe")
    tap("Ausritt")
    tap("Trainieren · 1 Zeitfenster")
    tap("Los!")
    for cue in js("sequence"):
        tap(["Schritt","Trab","Halt"][cue])
    assert js("h.skill===37 && s.slots===1")
    tap("Turnier")
    tap("Üben · 0 Taler")
    tap("Losreiten")
    tap("Pausieren")
    tap("Weiterreiten")
    swipe(240,360,-100,0)
    assert js('run.lane===0 && !run.feedback')
    js('run.elapsed=.68*duration()')
    swipe(190,410,0,-80)
    assert js('run.jump && sum(run.points)>=9')
    p.wait_for_timeout(175)
    assert js("parseFloat($('#rider').style.bottom)>12")
    tap("Pausieren")
    tap("Ritt abbrechen")
    tap("Üben · 0 Taler")
    tap("Losreiten")
    balance=js("s.money")
    # Advance only the animation clock to hit the center of all six windows.
    def perfect():
        js("""() => {
          for(const [lane,type] of gates){
            steer(lane)
            run.elapsed=.73*duration()
            cue(type)
            run.elapsed=1000
            frame(performance.now())
          }
        }""")
    perfect()
    assert js("s.money") == balance and not js("h.raced")
    tap("Weiter")
    assert p.get_by_role("button",name="Zum Start · 1 Zeitfenster").is_disabled()
    js("nextDay(s);groom(h,0);groom(h,3);render()")
    balance=js("s.money")
    potential=js("60+sum(prep(h))")
    tap("Zum Start · 1 Zeitfenster")
    tap("Losreiten")
    perfect()
    assert js("h.raced && s.slots===1") and js("h.best")==potential
    assert js("s.money") == balance+js("prize(h.best)")
    js("result(s,h,100)")
    p.reload()
    assert js("s.money") == balance+js("prize(h.best)")
    assert js("[59,60,74,75,89,90].map(prize)") == [60,120,120,200,200,300]
    assert js("scoreGate(false,false,0,.1)") == [0,0,0]
    assert js("scoreGate(true,true,.3,.1)") == [4,3,0]
    tap("Weiterspielen")
    js("nextDay(s);choose(1)")
    assert js("h.sick && blocked(s,h,true).length>0")
    tap("Gesundheit")
    tap("Tierärztin rufen · 0 Taler")
    assert js("!h.sick && h.recovery")
    tap("Hof")
    tap("Hofteam & Weideplan")
    money=js("s.money")
    tap("Heute einsetzen · 55 Taler")
    assert js("s.money") == money-55
    tap("Morgens auf die Weide · Aus")
    tap("Fertig")
    js("nextDay(s);go('Ausritt')")
    tap("Weide ansehen")
    assert js("s.herd.every(x=>x.outside)")
    tap("Zum Stall")
    assert not errors,errors
    print("APK assets, portrait, care, meadow, bridge, savings, buildings, purchase, training, scoring, recovery OK")
    b.close()
    server.shutdown()
