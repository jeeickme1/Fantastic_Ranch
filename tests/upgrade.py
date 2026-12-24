"""Simulate updating an existing origin using the two APK asset trees."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os, threading, tempfile, zipfile
from pathlib import Path
from functools import partial
from playwright.sync_api import sync_playwright

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    for minor in (6,7):
        with zipfile.ZipFile(f'builds/Fantastic-Ranch-0.{minor}.0.apk') as apk:
            apk.extractall(Path(tmp)/str(minor))
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=tmp))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p=b.new_page(is_mobile=True,has_touch=True,viewport=dict(width=360,height=720))
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    js=p.evaluate
    def load(v):p.goto(f'http://127.0.0.1:{server.server_port}/{v}/assets/')
    def tap(name):p.get_by_role('button',name=name,exact=True).first.tap(timeout=3000)
    load(6)
    js("""fresh();s.money=3000;buy(s,false,2);buy(s,true,2);meadow(s);nextDay(s);choose(2);h.name='Stern';s.autoPasture=s.helper=true;s.helperFirst=2;s.pair=[0,1];s.goal=3;h.best=83;save()""")
    previous=js("JSON.stringify(s)")
    load(7)
    tap('Neues Spiel');tap('Hof behalten');tap('Weiterspielen')
    assert js("JSON.stringify(s,(key,value)=>['ageDays','history'].includes(key)?undefined:value)") == previous
    assert js("h.ageDays===224 && h.history.some(e=>e.note.includes('83'))")
    assert js("h.name==='Stern' && s.money===790 && s.day===2 && s.built.includes(2)")
    js("go('Turnier');begin(true);cue(-1)")
    js("""() => {
      for(let i=0;i<6;i++){
        if(i>0){steer(gates[i][0]);run.elapsed=duration()*.73;cue(gates[i][1])}
        run.elapsed=1000;frame(performance.now())
      }
    }""")
    tap('Tor 1 langsam üben')
    assert js('run.drill===0 && duration()===6700')
    js("cue(-1);run.elapsed=1000;frame(performance.now())")
    tap('Weiter')
    assert js("JSON.stringify(s,(key,value)=>['ageDays','history'].includes(key)?undefined:value)") == previous
    js("go('Hof');preview(0,0)")
    tap('Dafür spare ich')
    assert js("s.goal===0")
    js("go('Stall');job()")
    tap('Bach · Ausflug zur Brücke oder Furt')
    assert js("s.task===1 && !earned(s)")
    js("go('Stall');book()")
    tap('Zum Titelbildschirm')
    tap('Neues Spiel');tap('Hof löschen und neu starten')
    assert js("s.day===1 && s.money===150 && h.name==='Maja'")
    assert not errors,errors
    print('0.6.0 → 0.7.0 saved state, cancellation, drill, goal, task and restart OK')
    b.close()
    server.shutdown()
