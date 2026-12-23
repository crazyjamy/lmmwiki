import {chromium} from 'playwright-core'
import {createState} from './web/dust-engine.mjs'
import {readGalaxyStory} from './web/galaxy-stories.mjs'
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
const live=process.env.LIVE
let errors=0
async function check([width,lv,locale,source,mode]){
const height=width===320?568:844,id=[width,lv,locale,source,mode].join('-'),p=await browser.newPage({viewport:{width,height},locale,reducedMotion:"reduce"})
p.setDefaultTimeout(9000)
p.on('pageerror',e=>{errors++; console.log(id,"PAGEERROR",e.message)})
if(!live)await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
const s=createState(),n=ROOMS[lv],g=!!(mode&1),sp=!!(mode&2)
s.roomLevel=lv;s.gold=g?(n?.goldCost||999999):0;s.sparkles=sp?(n?.cost||99999):0
const read=mode===0?0:mode===1||mode===3?lv:lv-1
for(let i=1;i<=read;i++)readGalaxyStory(s,i)
const chapters=ROOM_CHAPTERS.filter(c=>c.level<=read)
if(mode===3&&chapters.length){s.roomGrowth.claimed=chapters.map(c=>c.level);s.roomGrowth.decor=s.roomGrowth.claimed.at(-1)}
await p.addInitScript(([s,key,settings])=>{localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings))},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,introSeen:true}])
const click=async q=>{await p.locator(q).first().click();await p.waitForTimeout(120)}
const shot=async name=>p.screenshot({path:'/tmp/ux7'+(live?'repeat':process.env.BEFORE?'before':'local')+'/'+id+'-'+name+'.png'})
try{
await p.goto(live||'http://design.test/index.html',{waitUntil:'domcontentloaded',timeout:30000})
if(live)assert.equal(await p.locator('script[src*="game-"]').first().getAttribute('src'),process.env.BUNDLE)
await p.locator('.navigation [data-page=shop]').waitFor()
if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying')
if(source==='shop'){
 await click('.navigation [data-page=shop]')
 const line=await p.locator('.shop-galaxy-line').innerText()
 if(mode===2){await shot('fold');if(n)console.log(id,'SUMMARY',line.replaceAll('\n',' '))}
 if(n&&!process.env.BEFORE)assert.ok(line.includes((sp&&!g?n.cost:n.goldCost).toLocaleString(locale)),line)
 await click('.shop-galaxy-line')
}else if(source==='settings'){await click('#settings');await click('#modal [data-open-rooms]')}
else {await click('#roomQuestGuide');await click('#nari-tab-progress')}
const root=p.locator(source==='shop'?'.shop-galaxy-fold':'#roomList')
await root.waitFor()
await shot('main')
if(source==='shop')assert.equal(await root.locator('.shop-galaxy-price:visible').count(),0)
assert.equal(await root.locator('[data-upgrade-room]:visible').count(),n?2:0)
assert.equal(await root.locator('.galaxy-expansion').count(),n?1:0)
const txt=await root.innerText()
assert.doesNotMatch(txt,/NaN|undefined|Lv\.101/)
if(locale==='en')assert.doesNotMatch(txt,/[가-힣]/)
const overflow=await root.evaluate(e=>[e,...e.querySelectorAll('button,summary,.galaxy-expansion,.expansion-gains,.galaxy-stories')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+1).map(x=>[x.className,x.scrollWidth-x.clientWidth]))
assert.deepEqual(overflow,[])
if(n)for(const [currency,afford] of [['gold',g],['sparkles',sp]]){
 const btn=root.locator('[data-upgrade-room='+currency+']')
 assert.equal(await btn.isEnabled(),afford)
 assert.equal(await btn.getAttribute('data-target-level'),String(lv+1))
}
if(source!=='shop'){
 assert.equal(await p.locator('#modal [data-story-back]:visible').count(),+(source==='settings'))
 assert.equal(await root.locator('.galaxy-archive [data-room-story]').count(),lv)
 assert.equal(await root.locator('[data-galaxy-next-story]:visible').count(),+(read<lv))
 assert.equal(await root.locator('.galaxy-shortcuts [data-story-reward-ready]').count(),mode===3?0:chapters.length)
 assert.equal(await root.locator('[data-studio]').count(),+(lv>=10))
 assert.equal(await root.locator('.galaxy-archive > .ui-disclosure-summary').count(),1)
 await root.locator('.galaxy-stories').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
 await shot('stories')
 const controls=await p.locator('#modal .modal-heading button:visible').evaluateAll(es=>es.map(e=>[e.offsetWidth,e.offsetHeight]))
 assert.deepEqual(controls,source==='settings'?[[44,44],[44,44]]:[[44,44]])
 await p.evaluate(()=>document.fonts.ready)
 await p.locator('.galaxy-archive>summary').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
 await p.waitForTimeout(300)
 p.on('console',m=>console.log('browser',m.text()))
 await p.evaluate(()=>{
 const a=document.querySelector('.galaxy-archive')
 console.log(a.outerHTML.slice(0,230),a.open,a.offsetHeight)
 for(let t of ['click','toggle','beforetoggle','pointerdown','pointerup'])document.addEventListener(t,e=>{console.log(t,e.target.tagName,document.activeElement.tagName,JSON.stringify([...document.querySelectorAll('#modal *,#roomList,.galaxy-expansion,.room-payment,.galaxy-stories,.galaxy-archive,.galaxy-links')].filter(n=>n.scrollTop||n.id==="roomList").map(n=>[n.className,Math.round(n.getBoundingClientRect().top),n.offsetHeight,n.scrollTop])));setTimeout(()=>console.log('after',a.open,a.isConnected,e.defaultPrevented),30)},true)
 })
 await click('.galaxy-archive>summary')
 console.log(await p.locator('.galaxy-archive').evaluate(e=>[e.open,e.offsetHeight,e.outerHTML.slice(0,120)]))
 await p.waitForTimeout(500)
 await shot("open")
 return
 await p.locator('.galaxy-archive[open]').waitFor()
 assert.equal(await root.locator('.galaxy-shortcuts [data-room-story]:visible').count(),0)
 if(source==='settings'){
  if(mode===1)await p.goBack({timeout:3000})
  else if(mode===3)await p.keyboard.press('Escape')
  else await click('[data-story-back]')
  await p.locator('#gameLanguage').waitFor()
 }
}else if(n&&sp&&!g){
 await click('[data-upgrade-room=sparkles]')
 await root.locator('[data-growth-result]').waitFor()
 const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
 assert.deepEqual([saved.roomLevel,saved.gold,saved.sparkles],[lv+1,0,0])
}
console.log(id,'PASS')
}catch(e){errors++;console.log(id,'FAIL',e.stack.slice(0,380));await shot('error')}finally{await p.close()}
}
import {ROOMS,ROOM_CHAPTERS} from './web/rooms.mjs'
try{for(let i=0;i<1;i++)await check([375,99,'ko','nari',2])}finally{await browser.close()}
assert.equal(errors,0)
