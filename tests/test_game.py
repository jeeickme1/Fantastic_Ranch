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
    with zipfile.ZipFile("builds/Fantastic-Ranch-0.5.0.apk") as apk:
        for path in Path("src").rglob("*"):
            if path.is_file():
                assert path.read_bytes() == apk.read("assets/"+str(path.relative_to("src")))
        apk.extractall(tmp)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(Path(tmp)/"assets")))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM","/usr/bin/chromium"))
    p = b.new_page(is_mobile=True,has_touch=True)
    p.set_default_timeout(3000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    js = p.evaluate
    def tap(name):
        p.get_by_role("button", name=name, exact=True).first.tap()
    for width,height in [(320,568),(360,720),(390,844),(412,915)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.goto(f"http://127.0.0.1:{server.server_port}/")
        js("document.fonts.ready")
        assert js("Array.from(document.images).every(i=>i.naturalWidth>0)")
        assert js("$('.view').scrollHeight <= $('.view').clientHeight + 1")
        assert js("$('.panel').scrollWidth <= innerWidth")
    tap("Füttern")
    tap("Wasser")
    tap("Bürsten")
    for _ in range(3):
        p.locator(".brush .mud").first.tap()
    tap("Hufe")
    tap("Ausmisten")
    tap("Ausritt")
    tap("Alle auf die Weide · kostenlos")
    tap("Hofauftrag · 160 HT abholen")
    assert js("s.money===310 && h.mud===0 && h.trust===44")
    tap("Los geht’s · 1 Zeitfenster")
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
    tap("Hof")
    p.locator("article button").first.tap()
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
    tap("Üben · kostenlos")
    tap("Losreiten")
    tap("Pausieren")
    tap("Weiterreiten")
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
    tap("Zum Start · 1 Zeitfenster")
    tap("Losreiten")
    perfect()
    assert js("h.raced && s.slots===0 && h.best===60+sum(prep(h))")
    assert js("s.money") == balance+js("prize(h.best)")
    js("result(s,h,100)")
    p.reload()
    assert js("s.money") == balance+js("prize(h.best)")
    assert js("[59,60,74,75,89,90].map(prize)") == [60,120,120,200,200,300]
    assert js("scoreGate(false,false,0,.1)") == [0,0,0]
    assert js("scoreGate(true,true,.3,.1)") == [4,3,0]
    js("nextDay(s);choose(1)")
    assert js("h.sick && blocked(s,h,true).length>0")
    tap("Gesundheit")
    tap("Tierärztin rufen · kostenlos")
    assert js("!h.sick && h.recovery")
    assert not errors,errors
    print("APK assets, portrait, care, meadow, bridge, savings, buildings, purchase, training, scoring, recovery OK")
    b.close()
    server.shutdown()
