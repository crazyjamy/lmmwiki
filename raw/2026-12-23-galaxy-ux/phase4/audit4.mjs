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
await p.addInitScript(([s,key,settings])=>{if(!sessionStorage.seeded){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings));sessionStorage.seeded='1'}},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,introSeen:true}])
let click=async q=>{await p.locator(q).first().click();await p.waitForTimeout(240)}
let shot=async name=>p.screenshot({path:(live?'/tmp/ux4live/':'/tmp/ux4local/')+id+'-'+name+'.png'})
try{
await p.goto(live||'http://design.test/index.html',{waitUntil:'domcontentloaded',timeout:30000})
await p.locator('.navigation [data-page=shop]').waitFor()
if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying')
const focus=()=>p.evaluate(()=>document.activeElement.outerHTML.slice(0,160))
const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
const checkStory=async()=>{
 const text=await p.locator('.galaxy-stories').innerText()
 if(locale==='en')assert.doesNotMatch(text,/[가-힣]/)
 assert.equal(await p.locator('.galaxy-archive [data-room-story]').count(),lv)
 assert.ok(await p.locator('.galaxy-stories').evaluate(e=>e.scrollWidth<=e.clientWidth+1))
}
await click('#roomQuestGuide');await click('#nari-tab-progress')
if(source==='map')await click('#missionProgress [data-open-rooms]')
await p.locator('.galaxy-stories').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
await checkStory();await shot('summary')
if(lv===9||lv===11){
 await click('[data-galaxy-next-story]');await shot('first')
 if(lv===11)await click('.reader-next')
 await click('[data-reader-list]');await shot('list')
 console.log(id,'list',await focus())
 assert.equal(await p.locator('.galaxy-archive [data-room-story]:focus').getAttribute('data-room-story',{timeout:1200}),String(lv))
 await click('.galaxy-archive [data-room-story="'+lv+'"]');await click('[data-story-back]')
 assert.equal(await p.locator('.galaxy-archive [data-room-story]:focus').getAttribute('data-room-story',{timeout:1200}),String(lv))
 await checkStory()
}else if(lv===10||lv===20||lv===100){
 if(lv>10){await click('.galaxy-rewards > summary');await shot('rewards')}
 await click('.galaxy-shortcuts [data-room-story="10"]');await shot('reward')
 const prior=await saved()
 assert.equal(prior.roomGrowth.claimed.length,0)
 assert.equal(await p.locator('[data-room-reward="10"]').isDisabled(),false)
 await click('[data-room-reward="10"]')
 await p.locator('[data-room-reward="10"]:disabled').waitFor()
 await shot('claimed')
 await click('[data-story-back]');await checkStory();await shot('back')
 console.log(id,'back',await focus())
 assert.equal(await p.locator('.galaxy-shortcuts [data-room-story="10"]').count(),0)
 await p.reload({waitUntil:'domcontentloaded'})
 await p.locator('#roomQuestGuide').waitFor()
 const now=await saved()
 assert.equal(now.materials.essence.spark,prior.materials.essence.spark+3)
 assert.deepEqual(now.roomGrowth.claimed,[10]);assert.equal(now.roomGrowth.decor,10)
 await click('#roomQuestGuide');await click('#nari-tab-progress')
 await click('.galaxy-archive>summary');await click('[data-story-section="galaxy-stories-1"]>summary')
 await click('.galaxy-archive [data-room-story="10"]')
 assert.ok(await p.locator('[data-room-reward="10"]').isDisabled())
 await click('[data-reader-list]');await shot('list');await checkStory()
}else{
 await click('[data-galaxy-next-story]');await click('[data-story-back]');await shot('complete')
 assert.equal(await p.locator('[data-galaxy-next-story]').count(),0)
}
console.log(id,'PASS')
}catch(e){errors++;console.log(id,'FAIL',e.message.slice(0,420));await shot('error')}finally{await p.close()}
}
try{let list=[[390,10,'ko','nari'],[320,9,'ko','nari'],[320,20,'en','map'],[390,11,'ko','map'],[1280,100,'ko','nari'],[320,100,'en','nari'],[320,1,'ko','nari'],[1280,9,'en','map']];while(list.length)await Promise.all(list.splice(0,3).map(check))}finally{await browser.close()}
process.exitCode=errors?1:0
