"""5-11 브라우저 반복 전환 QA (로컬 복제본과 합성 저장만 사용)."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import statistics
import subprocess
from threading import Thread
import time

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--game', required=True, type=Path, help='게임 저장소 경로')
parser.add_argument('--chromium', help='선택: Chromium 실행 파일 경로')
parser.add_argument('--rounds', type=int, default=20)
parser.add_argument('--idle-seconds', type=int, default=35)
parser.add_argument('--width', type=int, default=390)
parser.add_argument('--height', type=int, default=844)
parser.add_argument('--lang', choices=['ko','en'], default='ko')
parser.add_argument('--reduced', action='store_true')
parser.add_argument('--input', choices=['pointer','dom'], default='pointer')
args = parser.parse_args()
assert args.rounds > 0 and args.idle_seconds >= 0
game = args.game.resolve()
# Do not bring the player's real save into this session.
source = """
import {sceneState} from './web/dev-scenes.mjs';
import {DUSTS} from './web/dust-data.mjs';
let s=sceneState({mode:'zones',star:'crumb',rank:3,entry:'greeting'});
s.roomLevel=30;s.gold=3210;s.sparkles=300;
s.collectionBook.discovered=DUSTS.slice(0,40).map(d=>d.id);
s.dusts[0].nickname='QA-Sola';s.dusts[0].readStories=[0,1];
s.seenMatureHomeNote=true;s.roomGrowth.read=[10,20,30];s.roomGrowth.claimed=[10,20,30];
console.log(JSON.stringify(s));
"""
seed = json.loads(subprocess.check_output(['node','--input-type=module','-e',source],cwd=game))
commit = subprocess.check_output(['git','rev-parse','HEAD'],cwd=game,text=True).strip()
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self,*_):
        pass
server = ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=game/'web'))
Thread(target=server.serve_forever,daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
prefs = dict(version=1,sound=False,volume=35,motionReduced=False,visualEffects=True,
             language=args.lang,introSeen=True)

def run(browser):
    context = browser.new_context(viewport={'width':args.width,'height':args.height},
        is_mobile=args.width<500,has_touch=args.width<500,
        reduced_motion='reduce' if args.reduced else 'no-preference')
    context.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    context.add_init_script(f"""
    if(!localStorage.getItem('tiny-dust-club-v1')) {{
      const s={json.dumps(seed)};s.life.lastSeen=Date.now();
      localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
      localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({json.dumps(prefs)}));
    }}
    window.qaLong=[];
    new PerformanceObserver(l=>qaLong.push(...l.getEntries().map(e=>e.duration))).observe({{entryTypes:['longtask']}});
    """)
    page=context.new_page()
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url)
    page.locator('#main[data-page-view=room]').wait_for()
    cdp=context.new_cdp_session(page)
    def memory():
        cdp.send('HeapProfiler.collectGarbage')
        cdp.send('HeapProfiler.collectGarbage')
        return {'heapMiB':round(cdp.send('Runtime.getHeapUsage')['usedSize']/1024**2,2),
                **cdp.send('Memory.getDOMCounters')}
    def data():
        return page.evaluate("JSON.parse(localStorage.getItem('tiny-dust-club-v1'))")
    durations=[]
    actions=0
    def click(selector,index=0):
        nonlocal actions
        # The diagnostic with an extra locator.wait_for and per-click timing
        # retained detached nodes. Do not combine that instrumentation here.
        if args.input=='pointer':
            start=time.monotonic()
            page.locator(selector).nth(index).click()
            durations.append((time.monotonic()-start)*1000)
            page.wait_for_timeout(100)
        else:
            ms=page.evaluate("""async ([selector,index])=>{
                const e=document.querySelectorAll(selector)[index];
                if(!e||e.disabled)throw Error(selector);
                e.scrollIntoView({block:'nearest',behavior:'instant'});
                const t=performance.now();e.click();
                await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                return performance.now()-t;
            }""",[selector,index])
            durations.append(ms)
            page.wait_for_timeout(70)
        actions+=1
    def close():
        if page.locator('#modal:not(.hidden)').count():
            click('#modal .close')
            page.wait_for_function("document.querySelector('#modal').classList.contains('hidden')")
            assert page.locator('#modal').evaluate('(e)=>e.childElementCount')==0
            assert not page.locator('.app-shell').evaluate('(e)=>e.inert')
    def nav(dest):
        click('.navigation [data-page='+dest+']')
        assert page.locator('#main').get_attribute('data-page-view')==dest
        assert page.evaluate('scrollY')<2
    close()
    assert data()['roomLevel']==30
    nav('shop')
    click('#buyFairy')
    page.wait_for_function("JSON.parse(localStorage.getItem('tiny-dust-club-v1')).fairyOwned")
    assert data()['sparkles']==220
    click('[data-shop-tab=trip]')
    before=data()['gold']
    click('[data-trip-buy="0"]')
    page.wait_for_function(f"JSON.parse(localStorage.getItem('tiny-dust-club-v1')).gold < {before}")
    assert data()['gold']==3204
    nav('room')
    def cycle():
        click('#roomQuestGuide')
        click('#nari-tab-growth')
        click('#nari-tab-progress')
        page.locator('#nari-panel-progress').evaluate('(e)=>e.scrollTop=e.scrollHeight')
        page.wait_for_timeout(120)
        page.locator('#nari-panel-progress').evaluate('(e)=>e.scrollTop=0')
        page.wait_for_timeout(180)
        click('#nari-tab-today')
        close()
        click('#adventureDoor')
        click('#modal .trip-tab[data-trip-tab=sky]')
        click('#modal .trip-tab[data-trip-tab=discover]')
        close()
        nav('collection')
        for f,n in [('missing',10),('found',40),('all',50)]:
            click('[data-dust-filter='+f+']')
            assert page.locator('.dust-card').count()==n
            if f=='missing':
                click('.dust-card',9)
                close()
        page.evaluate("document.querySelector('.dust-card:last-child').scrollIntoView({block:'center',behavior:'instant'})")
        nav('storage')
        click('[data-storage-tab=furniture]')
        click('[data-storage-tab=stars]')
        nav('shop')
        click('[data-shop-tab=materials]')
        click('[data-shop-tab=trip]')
        nav('room')
        assert not page.locator('#modal:not(.hidden)').count()
    cycle()
    samples=[{'round':0,**memory()}]
    start=time.monotonic()
    for i in range(1,args.rounds+1):
        cycle()
        if i%2==0 or i==args.rounds:
            samples.append({'round':i,**memory()})
            print(json.dumps(samples[-1]),flush=True)
    page.wait_for_timeout(args.idle_seconds*1000)
    samples.append({'round':'idle',**memory()})
    long_tasks=page.evaluate('qaLong')
    before=data()
    page.reload()
    page.locator('#main[data-page-view=room]').wait_for()
    close()
    after=data()
    for key in ('gold','sparkles','roomLevel','fairyOwned','materials','roomGrowth','collectionBook','ownedFurniture'):
        assert before[key]==after[key],key
    assert after['dusts'][0]['nickname']=='QA-Sola'
    assert after['dusts'][0]['readStories']==[0,1]
    assert (after['gold'],after['sparkles'],after['fairyOwned'])==(3204,220,True)
    assert not errors,errors
    result=dict(commit=commit,input=args.input,width=args.width,height=args.height,lang=args.lang,
        reduced=args.reduced,rounds=args.rounds,actions=actions,seconds=round(time.monotonic()-start,2),
        memory=samples,latencyKind='locator wall-clock' if args.input=='pointer' else 'DOM click to second frame',
        p50=round(statistics.median(durations),1),p95=round(sorted(durations)[int(.95*(len(durations)-1))],1),
        max=round(max(durations),1),longTasks=len(long_tasks),errors=errors,
        gold=after['gold'],sparkles=after['sparkles'])
    print(json.dumps(result,ensure_ascii=False),flush=True)
    context.close()

try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage'])
        try:
            run(browser)
        finally:
            browser.close()
finally:
    server.shutdown()
