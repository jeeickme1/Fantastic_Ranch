"""New 0.8 interactions against the packaged game. Run from the repository root."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import tempfile
import threading
import zipfile

from playwright.sync_api import sync_playwright


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    with zipfile.ZipFile("builds/Fantastic-Ranch-0.10.0.apk") as apk:
        apk.extractall(tmp)
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(
        SimpleHTTPRequestHandler, directory=str(Path(tmp) / "assets")))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    p = browser.new_page(is_mobile=True, has_touch=True, viewport=dict(width=390, height=844))
    p.set_default_timeout(5000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto(f"http://127.0.0.1:{server.server_port}/")
    js = p.evaluate

    def tap(name):
        root = p.locator("section") if p.locator("section").is_visible() else p
        root.get_by_role("button", name=name, exact=True).tap()

    def photo(name):
        if os.getenv("RANCH_PHOTOS"):
            js("Promise.all(Array.from(document.images).map(i=>i.decode()))")
            p.wait_for_timeout(120)
            p.screenshot(path=f"docs/{name}-0100.png")

    tap("Neues Spiel")
    tap("Maja wählen")
    photo("Hof")
    assert js("!s.built.length && capacity(s)===2 && !shoeDue(h)")
    pos = js("$('.resident').style.left")
    p.wait_for_timeout(240)
    assert pos != js("$('.resident').style.left")
    tap("Zum Stall")
    pose = js("$('.pony .poll').getAttribute('transform')")
    p.wait_for_timeout(200)
    assert pose != js("$('.pony .poll').getAttribute('transform')")
    tap("Bürsten")
    photo("Putzen")
    mark = js("$('.brush .stain').getAttribute('transform')")
    tap("Schließen")
    tap("Nächstes Pferd")
    tap("Bürsten")
    assert mark != js("$('.brush .stain').getAttribute('transform')")
    tap("Schließen")
    js("s.day=3;choose(0)")
    tap("Beschlag")
    photo("Schmiede")
    tap("Schließen")
    assert js("shoeDue(h) && !h.care[3] && !shoeDue(s.herd[1])")
    tap("Beschlag")
    for hits in range(3):
        p.wait_for_function("""() => {
          const px=parseFloat($('.heat i').style.left)
          const target=parseFloat($('.heat span').style.left)+15
          return Math.abs(px-target)<5
        }""")
        js("$('.hammer').click()")
        p.wait_for_timeout(320)
    assert js("h.care[3] && h.nextShoe===17 && !shoeDue(h)")
    p.reload()
    tap("Weiterspielen")
    assert js("h.nextShoe===17 && page==='Hof'")
    js("s.day=16")
    assert not js("shoeDue(h)")
    js("s.day=17")
    assert js("shoeDue(h)")
    js("fresh();groom(h,0);groom(h,1);groom(h,3);go('Ausritt')")
    p.locator(".routes button").first.tap()
    tap("Ohne Halt losreiten")
    tap("Schnell vorbeitraben")
    assert js("s.slots===2")
    tap("Anhalten und schnuppern lassen")
    tap("Zum Hof")
    tap("Ausritt")
    p.locator(".routes button").nth(1).tap()
    tap("Ohne Halt losreiten")
    tap("Am festen Ufer entlangführen")
    tap("Zum Hof")
    assert js("s.slots===0 && h.history.some(e=>e.kind==='path1')")
    # A retirement ranch reaches the festival through daily jobs alone.
    js("""fresh()
        for(const x of s.herd)x.ageDays=18*28
        for(let d=0;d<5;d++){
            for(const x of s.herd)for(let k=0;k<5;k++)groom(x,k)
            meadow(s)
            if(earned(s))collect()
            nextDay(s)
        }
        go('Hof')""")
    tap("Reitplatz")
    p.locator("section .primary").tap()
    assert js("s.built.includes(1) && !s.herd.some(x=>x.best)")
    for age in [18, 2]:
        js(f"h.ageDays={age}*28;for(let i=0;i<5;i++)groom(h,i);go('Hof')")
        balance = js("s.money")
        tap("Hoffest & Hofschmuck")
        tap("Auftreten · 1 Zeitfenster")
        tap("Ruhig begrüßen")
        tap("Im Stand grüßen" if age == 18 else "Zusammen im Schritt")
        tap("Anhalten und loben")
        tap("Zum Hof")
        assert js("s.showDay===s.day && s.bunting && s.slots===1")
        assert js("s.money") == balance + 100
        tap("Hoffest & Hofschmuck")
        assert p.locator("section .primary").is_disabled()
        tap("Schließen")
        js("nextDay(s)")
    js("fresh();s.built=[0,1,2,3,4,5];render()")
    photo("Ausbau")
    js("go('Turnier')")
    tap("Üben · 0 Taler")
    tap("Dressur")
    tap("Losreiten")
    assert js("gates.every(g=>g[1]!==3)")
    p.keyboard.press("ArrowLeft")
    p.mouse.move(165, 266)
    p.mouse.down()
    p.wait_for_timeout(330)
    js("run.elapsed=duration()*.72")
    p.mouse.up()
    assert js("sum(run.points)===10")
    js("abortRun()")
    tap("Üben · 0 Taler")
    tap("Kombination")
    tap("Losreiten")
    assert js("gates.some(g=>g[1]===3) && gates.some(g=>g[1]!==3)")
    js("run.elapsed=duration()*.58")
    photo("Turnier")
    assert not errors, errors
    print("Yard, moving care, smith, rides, festival, senior economy and disciplines OK")
    browser.close()
    server.shutdown()
