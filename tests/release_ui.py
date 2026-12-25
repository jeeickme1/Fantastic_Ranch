"""1.0 backups and motion controls against the packaged game. Run from the repository root."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import tempfile
import threading
import zipfile

from playwright.sync_api import sync_playwright


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    with zipfile.ZipFile("builds/Fantastic-Ranch-1.0.0.apk") as apk:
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
            p.screenshot(path=f"docs/{name}-100.png")

    import json
    photo("Titel")
    tap("Neues Spiel")
    tap("Maja wählen")
    js("""s.money=12000
      for(const i of [2,4,5]) buy(s,false,i)
      for(const n of [5,7,2,3,4]) buy(s,true,n)
      choose(0);h.care.fill(true);h.mud=0;meadow(s);s.rider={...baseRider,name:'Zoé'}
      h.study={type:0,end:Date.now()+900000};s.helper=true;s.pair=[0,1];s.booking=true;s.visit='accepted';s.job=true
      render()""")
    p.wait_for_timeout(2150)
    photo("Maja")
    tap("Nächstes Pferd")
    js("h.care.fill(true);h.mud=0;render()")
    p.wait_for_timeout(2600)
    photo("Fiete")
    assert js("s.herd.length===8 && h.id===1")
    original=js("JSON.stringify(s)")
    tap("Stallbuch")
    tap("Spielstände")
    tap("Kopie auf diesem Gerät sichern")
    assert js("decodeFarm(readSlot(slotKey(0)), true)?.herd.length===8")
    js("$('#toast').hidden=true")
    photo("Sicherung")
    with p.expect_download() as download:
        tap("Als Datei speichern")
    file=Path(tmp)/"farm.json"
    download.value.save_as(file)
    saved=json.loads(file.read_text())
    assert saved["farm"]==json.loads(original)
    tap("Schließen")
    js("sleep()")
    assert js("s.day===2 && decodeFarm(readSlot(slotKey(1)),true).day===1")
    p.reload()
    tap("Spielstände")
    p.locator(".taskRow").filter(has_text="Meine Sicherung").tap()
    tap("Zurück")
    assert js("s.day===2")
    p.locator(".taskRow").filter(has_text="Tageswechsel").tap()
    tap("Hof wiederherstellen")
    assert js("JSON.stringify(s)") == original
    js("backups()")
    p.locator(".taskRow").filter(has_text="Vor Neustart").tap()
    tap("Hof wiederherstellen")
    assert js("s.day===2")
    js("localStorage.setItem(key,'broken')")
    p.reload()
    assert not p.get_by_role("button",name="Weiterspielen").count()
    tap("Spielstände")
    p.locator(".taskRow").filter(has_text="Meine Sicherung").tap()
    tap("Hof wiederherstellen")
    assert js("JSON.stringify(s)") == original
    js("localStorage.clear()")
    p.reload()
    tap("Spielstände")
    with p.expect_file_chooser() as picker:
        tap("Datei öffnen")
    picker.value.set_files(file)
    tap("Hof wiederherstellen")
    p.reload()
    tap("Weiterspielen")
    assert js("JSON.stringify(s)") == original
    js('backups()')
    saved["farm"]["herd"][0]["id"]=1
    p.locator("#saveFile").set_input_files(dict(name="bad.json",mimeType="application/json",buffer=json.dumps(saved).encode()))
    p.wait_for_function("$('#toast').textContent.includes('gültige Sicherung')")
    assert js("JSON.stringify(s)") == original
    assert js("""()=>{
        for(const modify of [x=>x.rider.colors=[4,4,4,4],x=>x.logs=['<img>'],x=>x.herd[0].study.type=9,x=>x.money=-4]){
            const copy=JSON.parse(JSON.stringify(s))
            modify(copy)
            if(decodeFarm(snapshot(copy),true))return false
        }
        return true
    }""")
    tap('Schließen')
    tap('Stallbuch')
    tap('Bewegung reduzieren · Aus')
    tap('Schließen')
    tap('Ausritt')
    tap('Gangarten entdecken')
    assert js("$('.piste').classList.contains('paused')")
    tap('Galopp')
    tap('Zeitlupe')
    tap('Abspielen')
    p.wait_for_timeout(360)
    tap('Anhalten')
    stopped=js("$('.studyHorse').innerHTML")
    p.wait_for_timeout(150)
    assert js("$('.studyHorse').innerHTML")==stopped
    tap('Schließen')
    js("s.calm=false;choose(0);go('Ausritt')")
    tap('Gangarten entdecken')
    tap('Trab')
    tap('Zeitlupe')
    photo("Gangarten")
    tap('Schließen')
    js("go('Turnier');begin(true);steer(0);run.elapsed=.73*duration();cue(3);run.elapsed=420;frame(performance.now());run.paused=true")
    assert js("parseFloat($('#rider').style.bottom)>30 && $('.foot0 g').getAttribute('transform').includes('-')")
    photo('Sprung')
    js("abortRun()")
    assert not errors,errors
    print("8 horses, file round trip, rollback, damaged save, time controls and jump OK")
    browser.close()
    server.shutdown()
