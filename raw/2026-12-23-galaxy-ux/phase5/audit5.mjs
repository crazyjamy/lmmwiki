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
async function check([width,lv,locale,source]){
const height=width===320?568:844,id=[width,lv,locale,source].join('-'),p=await browser.newPage({viewport:{width,height},locale,reducedMotion:'reduce'})
p.setDefaultTimeout(5000)
p.on('pageerror',e=>console.log(id,'PAGEERROR',e.message))
if(!live)await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
let s=createState();s.roomLevel=lv;s.gold=lv===99?123456789:10000;s.sparkles=lv===99?123456789:2050
for(let i=1;i<=(lv===1?0:lv===9?8:lv===11?9:lv);i++)readGalaxyStory(s,i)
if(lv>=20){s.roomGrowth.claimed=[10,20];s.roomGrowth.decor=20}
await p.addInitScript(([s,key,settings])=>{if(!sessionStorage.seeded){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings));sessionStorage.seeded='1'}},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,introSeen:true}])
let click=async q=>{await p.locator(q).first().scrollIntoViewIfNeeded();await p.waitForTimeout(100);await p.locator(q).first().click();await p.waitForTimeout(380)}
let shot=async name=>p.screenshot({path:(live?'/tmp/ux5live/':'/tmp/ux5local/')+id+'-'+name+'.png'})
try{
await p.goto(live||'http://design.test/index.html',{waitUntil:'domcontentloaded',timeout:30000})
await p.locator('.navigation [data-page=shop]').waitFor()
if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying')
const map='#roomList',plan='[data-story-section="galaxy-plan"]',back='#modal [data-story-back]'
if(source==='settings'){await click('#settings');await click('#modal [data-open-rooms]')}
if(source==='nari'){await click('#roomQuestGuide');await click('#nari-tab-progress')}
if(source==='shop'){await click('.navigation [data-page=shop]');await click('.gl-cover')}
if(source==='guest'){await click('[data-room-guest]');await click('#modal [data-open-rooms]')}
await p.locator(map).waitFor()
await shot('entry')
const count=async selector=>p.locator('#modal '+selector).count()
assert.equal(await count('.mission-return'),0)
assert.equal(await count('[data-story-back]'),Number(['settings','guest'].includes(source)))
assert.equal(await count('[data-studio]'),Number(lv>=10))
assert.equal(await count('[data-my-sky]'),Number(lv>=90))
assert.equal(await count('[data-upgrade-room]'),lv<100?2:0)
assert.equal(await count('.galaxy-stories'),1)
assert.equal(await count('[data-open-rooms]'),0)
const verify=async()=>{
 const result=await p.locator(map).evaluate(e=>[e.scrollWidth-e.clientWidth,...[...e.querySelectorAll('button,summary,table')].filter(b=>b.clientWidth&&b.scrollWidth>b.clientWidth+2).map(b=>b.innerText.slice(0,50))])
 assert.deepEqual(result,[0])
 if(locale==='en')assert.doesNotMatch(await p.locator(map).innerText(),/[가-힣]/)
}
await verify()
if(source==='nari'){
 await p.locator(plan).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
 await shot('links')
 assert.deepEqual(await p.locator(plan+'>summary').evaluate(e=>[e.querySelectorAll('svg').length,getComputedStyle(e,'::after').content]),[1,'none'])
 await click(plan+'>summary')
}
await p.locator('.room-decades').evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}))
await p.waitForTimeout(200)
await shot('map')
const issues=await p.locator('#roomList summary:visible').evaluateAll(es=>es.filter(e=>e.querySelectorAll('svg').length!==1||!['none','normal'].includes(getComputedStyle(e,'::after').content)||e.getBoundingClientRect().height<43.99).map(e=>[e.innerText,getComputedStyle(e,'::after').content,e.getBoundingClientRect().height]))
assert.deepEqual(issues,[])
if(lv<99){
 const stage='#roomList .room-decades .growth-step details:has(.growth-levels)'
 await click(stage+'>summary')
 await p.locator(stage).first().evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}))
 await p.waitForTimeout(200);await shot('cost')
 assert.equal(await count('.growth-levels:visible'),1)
 await verify()
 await click(stage+'>summary')
}
if(lv>=30){
 await click('.room-past-chapters>summary')
 await click('[data-story-section="room-10"]>summary')
 await click('[data-room-decor="10"]')
 await p.locator('[data-story-section="room-10"] [data-room-decor="0"]').waitFor()
 await shot('decor')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).roomGrowth.decor),10)
 await verify()
}
if(lv>=10){
 await click('#roomList [data-studio]')
 await p.locator('.gl-studio').waitFor()
 assert.equal(await count('[data-story-back]'),1)
 await shot('studio')
 await click(back)
 await p.locator(map).waitFor()
 if(source==='nari')assert.ok(await p.locator(plan).evaluate(e=>e.open))
 assert.equal(await count('[data-studio]'),1)
}
if(source==='settings'||source==='guest'){
 await click(back)
 await p.locator(source==='settings'?'#gameLanguage':'[data-visit-album]').waitFor()
}
if(source==='shop'){await click('#modal .close');await p.locator('.gl-cover').waitFor()}
console.log(id,'PASS')
}catch(e){errors++;console.log(id,'FAIL',e.message.slice(0,320));await shot('error')}finally{await p.close()}
}
try{let list=[[390,10,'ko','nari'],[320,9,'ko','shop'],[390,10,'ko','settings'],[320,30,'en','nari'],[1280,100,'ko','settings'],[390,30,'ko','guest'],[320,1,'ko','nari'],[1280,90,'en','nari']];while(list.length)await Promise.all(list.splice(0,3).map(check))}finally{await browser.close()}
process.exitCode=errors?1:0
