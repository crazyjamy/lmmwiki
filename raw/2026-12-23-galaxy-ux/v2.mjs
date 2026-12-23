import {chromium} from 'playwright-core'
import {createState} from './web/dust-engine.mjs'
import {readGalaxyStory} from './web/galaxy-stories.mjs'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'
const browser=await chromium.launch({channel:'chrome'})
try{
for(const [width,height,lv] of [[390,844,9],[320,568,9],[390,844,10],[320,568,10]]){
const p=await browser.newPage({viewport:{width,height},locale:'ko',reducedMotion:'reduce'})
p.setDefaultTimeout(2800)
await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
let s=createState();s.roomLevel=lv;s.gold=10000;s.sparkles=2050
for(let i=1;i<=(lv===9?8:lv);i++)readGalaxyStory(s,i)
await p.addInitScript(s=>localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s)),s)
let click=async q=>{await p.locator(q).first().click();await p.waitForTimeout(360)}
await p.goto('http://design.test/index.html');if(await p.locator('#beginPlaying').count())await click('#beginPlaying');await click('.navigation [data-page=shop]');await click('.shop-galaxy-line');await click('.shop-galaxy-fold [data-quest-guide=progress]')
const shot=async key=>{await p.waitForTimeout(190);console.log(width,lv,key,await p.evaluate(()=>{let b=document.querySelector('#modal .room-payment-options').getBoundingClientRect();return [b.y,b.bottom,...[...document.querySelectorAll('#modal .room-payment-options button')].map(e=>[e.clientWidth,e.scrollWidth,e.clientHeight]),document.querySelector('#modal .modal-body').scrollWidth]}));await p.screenshot({path:'v2/'+width+'-'+lv+'-'+key+'.png'})}
await shot('before')
await p.addStyleTag({path:'draft.css'})
await p.evaluate(async lv=>{
const {uiIcon}=await import('/ui-icons.mjs'),icon=n=>uiIcon(n)
let nine=lv===9,el=document.querySelector('#missionProgress'),pay=el.querySelector('.room-payment-options'),sky=document.querySelector('.gl-cover .level-horizon')?.outerHTML||''
el.innerHTML=`<div id="draft">
<details class="now"><summary><strong>Lv.${lv}　${nine?'첫빛 성단':'햇무리 성운'}</strong><span>별 자리 1 / ${lv*2}　⌄</span></summary><div>빈자리 ${lv*2-1} · 가구 0 / ${nine?6:7} · 보관함 ${nine?280:290}<br>골드 보상 +72% · 최고 Lv.100</div></details>
<section class="grow"><div class="skyDraft gl-cover"></div><div class="head"><small>다음 확장</small><strong>Lv.${lv+1}　햇무리 성운</strong></div>
<div class="gains"><b>별 자리 ${lv*2} → ${lv*2+2}</b><span>${nine?'가구 자리 +1':'골드 +72% → +73%'}　보관함 +10</span></div>
<details class="more"><summary>${nine?'별빛 공방 등 5가지 기능과 새 이야기':'새 이야기 1편'}　⌄</summary><div>${nine?'별빛 공방 · 공간 2 · 먼 하늘 원정<br>데이터 회수 캡슐 획득 임무 · 가구 강화 Lv.4<br>이야기 ‘태양 둘레의 왕관’<br>읽고 받는 보상 · 햇살 정수 3개, 열린 창 장식':'이야기 ‘열린 창 곁에서’'}</div></details>
<div class="cost">골드 또는 반짝이로 넓히기</div><div id="slot"></div></section>
<section class="read"><header><strong>은하계 이야기</strong><span>${nine?'8 / 9편 읽음':'10편 모두 읽음'}</span></header>
<div class="entry">${icon('story')}<div><small>${nine?'새 이야기':'이야기 보상 1개 받기'}</small><b>Lv.${lv} · ${nine?'창문 너머의 빛':'태양 둘레의 왕관'}</b></div>${icon('next')}</div><footer>전체 이야기 보기</footer></section>
<section class="road">${nine?'': '<b>다음 목표 · Lv.12</b><div>우주 먼지 포집기 획득 임무</div>'}<footer>${nine?'':'별빛 공방 열기　　 '}성장 지도 보기</footer></section></div>`
el.querySelector('#slot').replaceWith(pay)
const {showHorizon}=await import('/level-horizon.mjs'),{ROOMS}=await import('/rooms.mjs')
showHorizon(el.querySelector('.skyDraft'),ROOMS[lv])

},lv)
await shot('after')
await p.evaluate(()=>document.querySelectorAll('#draft details').forEach(d=>d.open=true));await shot('open')
await p.evaluate(()=>document.querySelectorAll('#draft details').forEach(d=>d.open=false));await p.locator('#draft .road').evaluate(e=>e.scrollIntoView({block:'end',behavior:'instant'}));await shot('bottom')
await p.close()
}
}finally{await browser.close()}
