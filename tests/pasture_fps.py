"""Measure SVG updates in Chromium at two viewport sizes. This is not hardware FPS."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import threading
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="src"))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    print(browser.version)
    for width, height in [(1280, 800), (768, 1024)]:
        page = browser.new_page(viewport=dict(width=width, height=height))
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        page.evaluate("""
          fresh()
          s.money=10000
          for(const i of [2,4,5]) buy(s,false,i)
          for(const n of [5,7,2,3,4]) buy(s,true,n)
          go('Ausritt')
          pasture()
        """)
        assert page.locator(".walker").count() == 8
        page.wait_for_timeout(800)
        rate = page.evaluate("""()=>new Promise(resolve=>{
          const start=performance.now()
          let frames=0
          const observer=new MutationObserver(()=>frames++)
          observer.observe($('.walker .poll'),{attributes:true,attributeFilter:['transform']})
          setTimeout(()=>{
            observer.disconnect()
            resolve(frames*1000/(performance.now()-start))
          },5000)
        })""")
        print(f"{width} × {height} · {rate:.1f} updates/s")
        page.close()
    browser.close()
    server.shutdown()
