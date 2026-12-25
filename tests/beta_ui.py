"""Exercise the 0.10 APK in a mobile Chromium viewport, including local time boundaries."""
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
    p = browser.new_page(is_mobile=True, has_touch=True, timezone_id="Europe/Berlin", viewport=dict(width=390, height=844))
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

    for width,height in [(320,568),(360,720),(390,844),(412,915)]:
        p.set_viewport_size(dict(width=width,height=height))
        assert js("$('.version').textContent==='v0.10.0' && $('.version').getBoundingClientRect().bottom<=innerHeight")
        js("fresh();go('Stall')")
        for age in [0,2,6,18]:
            js(f"h.ageDays={age}*28;render()")
            assert js("""()=>{
                const stage=$('.stage').getBoundingClientRect(), button=$('.panel').getBoundingClientRect()
                const foot=$('.pony .shade').getBoundingClientRect()
                const floor=foot.y+foot.height/2
                return floor>stage.y+.81*stage.height && floor+3<button.y
            }"""), (width,age)
        # Sample two direction changes at controlled frame times in the brush scene.
        assert js("""()=>{
            const raf=window.requestAnimationFrame
            let tick
            window.requestAnimationFrame=fn=>{tick=fn}
            try{
                h.ageDays=168
                brush()
                const field=$('.brush'),svg=field.querySelector('svg')
                const start=performance.now(), speed=1.15*(1-h.trust*.003)
                let previous=-6,fronts=0,inTurn=false
                for(let i=0;i<=200;i++){
                    tick(start+50*i/speed)
                    const shift=parseFloat(svg.style.transform.slice(11))
                    const yaw=field.querySelector('.barrel').transform.baseVal.consolidate().matrix.a
                    if(Math.abs(shift-previous)>.01 && Math.sign(shift-previous)!==Math.sign(yaw))return false
                    previous=shift
                    const facing=field.dataset.turning==='yes'
                    if(facing&&!inTurn)fronts++
                    inTurn=facing
                }
                return fronts===2
            }finally{window.requestAnimationFrame=raf;closeSheet()}
        }""")
        js("localStorage.clear();titleScreen()")
    photo("Titel")
    tap("Neues Spiel")
    photo("Wahl")
    tap("Fiete wählen")
    assert js("s.idx===1 && h.id===1 && s.herd.length===2")
    tap("Reitprofil")
    tap("Aussehen & Name")
    p.locator("section input").fill("Nina")
    tap("Helm 3")
    tap("Reitjacke 2")
    p.locator("section select").select_option(index=2)
    photo("Reitfigur")
    tap("Speichern")
    tap("Schließen")
    tap("Sattelkammer")
    tap("Nacht · 75 Taler")
    tap("Beere · 45 Taler")
    tap("Gold · 30 Taler")
    photo("Sattel")
    tap("Anlegen · 150 Taler")
    assert js("s.money===0 && h.gear.join()==='1,1,1' && !s.herd[0].gear")
    p.reload()
    tap("Weiterspielen")
    tap("Sattelkammer")
    tap("Anlegen · 0 Taler")
    js("go('Turnier');begin(true)")
    assert js("$('#rider svg').ariaLabel==='Nina auf Fiete' && $('#rider svg').innerHTML.includes('#ca3056')")
    photo("Ritt")
    js("abortRun();choose(0);h.mud=0;render()")
    p.wait_for_timeout(1750)
    photo("Maja")
    js("choose(1);go('Hof')")
    tap("Reitprofil")
    tap("Im Takt üben")
    tap("Start")
    center=p.locator(".beat").bounding_box()
    for i in range(6):
        p.wait_for_function("document.querySelector('.beat.on') !== null", polling="raf")
        if i%2:p.keyboard.press("Space")
        else:p.touchscreen.tap(center["x"]+center["width"]/2,center["y"]+center["height"]/2)
        p.wait_for_function("!document.querySelector('.beat.on')",polling="raf")
    p.wait_for_selector("section h2:has-text('Im Takt ·')")
    assert js("rider().skills[0]>=5")
    tap("Fertig")
    tap("Ausritt")
    tap("Ausbildung · Fiete")
    tap("Stangenarbeit · 15 min · +4")
    end=js("h.study.end")
    assert js("h.skill===35 && !!$('.study').disabled")
    js("nextDay(s);save()")
    assert js("h.skill===35 && h.study.end")==end
    p.reload()
    assert js("!completeLessons(h.study.end-1)")
    assert js("completeLessons(h.study.end) && h.skill===39 && !h.study")
    p.reload()
    assert js("h.skill===39 && !completeLessons(Date.now()+1e9)")
    tap("Weiterspielen")
    # Simulate both a live change and a restart around local midnight.
    p.clock.set_fixed_time("2026-03-29T00:00:59+01:00")
    js("refreshTime();daily()")
    day=js("eventDay()")
    p.clock.set_fixed_time("2026-03-29T00:01:00+01:00")
    p.wait_for_function("Number($('#daily').dataset.day)===eventDay()")
    assert js("eventDay()")==day+1
    money=js("s.money")
    js("answerEvent(eventDay(),events[eventDay()%7][4])")
    assert js("s.money")==money+40
    p.reload()
    js("answerEvent(eventDay(),events[eventDay()%7][4])")
    assert js("s.money")==money+40
    p.clock.set_fixed_time("2026-03-28T15:00:00+01:00")
    js("answerEvent(eventDay(),events[eventDay()%7][4])")
    assert js("s.money")==money+40
    p.clock.set_fixed_time("2026-03-30T00:01:00+02:00")
    assert js("eventDay()")==day+2
    assert not errors,errors
    print("0.10 title, floor, first horse, rider, tack, rhythm, offline training, DST and daily payout OK")
    browser.close()
    server.shutdown()
