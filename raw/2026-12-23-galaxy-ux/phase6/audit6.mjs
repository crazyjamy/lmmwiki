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
const height=width===320?568:844,id=[width,lv,locale,source].join('-'),p=await browser.newPage({viewport:{width,height},locale,reducedMotion:mode==="os"?"reduce":"no-preference"})
p.setDefaultTimeout(5000)
p.on('pageerror',e=>console.log(id,'PAGEERROR',e.message))
if(!live)await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
let s=createState();s.roomLevel=lv;s.gold=source==="receipt"?10000:123456789;s.sparkles=lv===99?123456789:2050
for(let i=1;i<=(lv===1?0:source==="receipt"?8:lv===11?9:lv);i++)readGalaxyStory(s,i)
if(lv>=20){s.roomGrowth.claimed=[10,20];s.roomGrowth.decor=20}
await p.addInitScript(([s,key,settings])=>{if(!sessionStorage.seeded){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings));sessionStorage.seeded='1'}},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,motionReduced:mode==="app",visualEffects:mode!=="off",introSeen:true}])
let click=async q=>{await p.locator(q).first().scrollIntoViewIfNeeded();await p.waitForTimeout(100);await p.locator(q).first().click();await p.waitForTimeout(380)}
let shot=async name=>p.screenshot({path:(live?'/tmp/ux6live/':'/tmp/ux6local/')+id+'-'+name+'.png'})
try{
await p.goto(live||'http://design.test/index.html',{waitUntil:'domcontentloaded',timeout:30000})
if(live)assert.match(await p.locator('script[src*="game-"]').first().getAttribute('src'),/1128e1b453444a96/)
await p.locator('.navigation [data-page=shop]').waitFor()
if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying')
if(source==='shop'){await click('.navigation [data-page=shop]');await click('.shop-galaxy-line')}
else if(source==='settings'){await click('#settings');await click('#modal [data-open-rooms]')}
else {await click('#roomQuestGuide');await click('#nari-tab-progress')}
const root=source==='shop'?'#main ':'#roomList ',pay=root+'[data-upgrade-room=gold]',result=p.locator(root+'[data-growth-result]')
if(source==='nari')await click('.galaxy-archive>summary')
await click(pay)
await result.waitFor()
await shot('result')
let data=await result.evaluate(el=>({animation:getComputedStyle(el.querySelector('canvas')).animationName,focused:document.activeElement===el,overflow:el.scrollWidth-el.clientWidth,title:el.querySelector('h3').textContent}))
console.log(id,data)
assert.equal(data.title,'Lv.'+lv+' → Lv.'+(lv+1))
assert.equal(data.animation,mode?'none':'growth-sunrise')
assert.ok(data.focused&&data.overflow<=1)
assert.equal(await p.locator(root+"[data-expansion-sky] canvas:visible").count(),0)
assert.equal(await p.locator('[data-room-story="'+(lv+1)+'"]:visible').count(),1)
if(lv===99)assert.equal(await p.locator('[data-upgrade-room]:visible,.room-map-final:visible').count(),0)
if(source==='receipt'){
 await click('.growth-summary summary');await shot('unlocks')
 await click('[data-growth-result] [data-room-story]')
 await click('[data-room-reward="10"]')
 await click('[data-reader-list]')
 await p.locator('.galaxy-archive [data-room-story="10"]:focus').waitFor()
 await p.reload({waitUntil:'domcontentloaded'})
 await p.locator('#roomQuestGuide').waitFor()
 let saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
 assert.equal(saved.gold,280);assert.equal(saved.roomLevel,10);assert.deepEqual(saved.roomGrowth.claimed,[10]);assert.equal(saved.roomGrowth.decor,10)
}else if(lv<99){
 await click(pay)
 assert.equal(await result.count(),1)
 assert.equal(await result.locator('h3').textContent(),'Lv.'+(lv+1)+' → Lv.'+(lv+2))
}
console.log(id,'PASS')
}catch(e){errors++;console.log(id,e.message.slice(0,360));await shot('error')}finally{await p.close()}
}
try{let list=[[390,9,'ko','receipt'],[320,9,'en','shop','off'],[375,99,'ko','settings','os'],[430,1,'ko','nari','app'],[1280,49,'en','nari'],[320,99,'en','shop']];while(list.length)await Promise.all(list.splice(0,3).map(check))}finally{await browser.close()}
assert.equal(errors,0)
