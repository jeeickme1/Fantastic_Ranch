"""0.10 guest visits, errands and task book against the packaged game. Run from the repository root."""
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

    def row(title):
        p.locator("section .taskRow").filter(has_text=title).tap()

    def reload():
        p.reload()
        tap("Weiterspielen")

    def ready(day):
        js(f"fresh();s.day={day};h.care.fill(true);h.mud=0;go('Hof')")

    def to_bridge():
        tap("Aufsteigen")
        tap("Trab")
        tap("Schritt")

    photo("Titel")
    tap("Neues Spiel")
    tap("Maja wählen")
    start = p.locator(".arrival").bounding_box()
    p.wait_for_timeout(650)
    assert p.locator(".arrival").bounding_box()["y"] != start["y"]
    js("$('.arrival').getAnimations()[0].finish()")
    photo("Besuch")
    tap("Lina begrüßen")
    assert p.get_by_role("button", name="Buchung annehmen").is_visible()
    tap("Schließen")
    p.emulate_media(reduced_motion="reduce")
    tap("Offene Pflege")
    p.locator(".chores").last.get_by_role("button", name="Wasser").tap()
    assert js("h.id===1 && h.care[1] && !s.herd[0].care[1]")
    js("s.money=0;h.sick=true;render()")
    tap("Gesundheit")
    tap("Tierärztin rufen · 0 Taler")
    assert js("s.money===0 && !h.sick")
    js("fresh(); s.herd.forEach(x=>x.care.fill(true));meadow(s);go('Hof')")
    assert js("!$('.alertCare') && !!$('.jobs em') && !$('.quest')")
    tap("Aufgabenbuch")
    photo("Aufgaben")
    assert "kein echtes Geld" in p.locator("section").inner_text()
    row("Hofauftrag")
    reload()
    js("collect()")
    assert js("s.money===310 && s.job && !$('.jobs em')")
    tap("Aufgabenbuch")
    assert p.locator(".complete").first.inner_text().find("Erledigt") >= 0
    row("Tagesereignis")
    assert p.locator("#daily").is_visible()
    tap("Schließen")

    # Calm guest refuses the ford. Closing a trip cannot consume time or grant rewards.
    ready(1)
    tap("Lina begrüßen")
    tap("Buchung annehmen")
    reload()
    tap("Aufgabenbuch")
    row("Gebucht")
    tap("Weiterplanen")
    tap("Fiete wählen")
    assert p.get_by_role("button", name="Sonnenbach").is_disabled()
    tap("Maja wählen")
    photo("Planung")
    tap("Sonnenbach")
    tap("Furt · +4 Training · 10 Energie extra")
    assert "zu aufregend" in p.locator("section").inner_text()
    photo("Halt")
    tap("Picknick · +4 Vertrauen")
    tap("An der Wiese halten und Wasser anbieten")
    tap("Schließen")
    assert js("!trip && s.booking && s.money===150 && h.trust===30 && s.slots===2")
    tap("Sonnenbach")
    tap("Picknick · +4 Vertrauen")
    tap("An der Wiese halten und Wasser anbieten")
    to_bridge()
    assert not p.get_by_role("button", name="Durch die flache Furt").count()
    tap("Über den Uferweg")
    reload()
    js("cross(3)")
    assert js("h.trust===44 && !h.crossed && s.guided && !s.booking && s.slots===1 && s.money===240 && h.energy===65")
    assert not p.locator(".arrival").count()
    tap("Ausritt")
    tap("Tannenwald")
    tap("Ohne Halt losreiten")
    tap("Anhalten und schnuppern lassen")
    assert js("s.money===240 && s.slots===0")

    ready(3)
    tap("Jona begrüßen")
    tap("Buchung annehmen")
    js("h.energy=40;render()")
    tap("Sonnenbach")
    tap("Furt · +4 Training · 10 Energie extra")
    assert "45 Energie" in p.locator("section").inner_text()
    tap("Schließen")
    js("h.energy=100;render()")
    tap("Sonnenbach")
    tap("Furt · +4 Training · 10 Energie extra")
    tap("Dem markierten Weg folgen")
    to_bridge()
    tap("Durch die flache Furt")
    assert js("h.energy===55 && h.skill===35 && s.money===240 && s.slots===1")
    js("nextDay(s);go('Hof')")
    assert js("!s.guided && !s.visit && !s.booking && !$('.arrival')")

    ready(5)
    tap("Mira begrüßen")
    tap("Heute absagen")
    reload()
    assert js("!$('.arrival') && s.money===150 && s.slots===2")
    ready(5)
    tap("Mira begrüßen")
    tap("Auftrag annehmen")
    reload()
    tap("Aufgabenbuch")
    row("Erfrischung")
    tap("Heiße Schokolade")
    assert js("s.money===150")
    tap("Frisches Wasser")
    reload()
    js("serveGuest(0)")
    assert js("s.money===175 && s.visit==='done' && s.slots===2")
    ready(7)
    tap("Emil begrüßen")
    tap("Auftrag annehmen")
    tap("Zum Stall")
    tap("Von vorne ruhig ansprechen")
    assert js("s.money===185 && s.visit==='done' && s.slots===2")

    ready(1)
    js("go('Stall')")
    photo("Maja")
    js("go('Hof');customize()")
    photo("Reitfigur")
    js("go('Turnier');begin(true)")
    photo("Ritt")
    js("pauseRun()")
    p.reload()
    for width,height in [(320,568),(360,720),(390,844),(412,915)]:
        p.set_viewport_size(dict(width=width,height=height))
        ready(3)
        js("s.money=12345;go('Hof')")
        for command in ["tasks()", "toDo()", "bookRide(true)", "plan(2)"]:
            js(command)
            assert js("""()=>{
                const node=overlay.hidden?$('.scroll'):sheet
                return node.scrollWidth<=node.clientWidth+1 && $('.top').scrollWidth<=innerWidth
            }"""), (width,command)
    js("fresh();s.money=10000;for(const i of [2,4,5])buy(s,false,i);for(const n of [5,7,2,3,4])buy(s,true,n);h=s.herd[s.idx];go('Ausritt')")
    assert js("s.herd.length===8 && $('.chosen').getBoundingClientRect().right<=innerWidth")
    tap("Maja wählen")
    assert js("s.idx===0 && h.name==='Maja'")
    assert not errors, errors
    print("Task book, care shortcuts, two guests at the brook, solo trip, errands, persistence and portrait layout OK")
    browser.close()
    server.shutdown()
