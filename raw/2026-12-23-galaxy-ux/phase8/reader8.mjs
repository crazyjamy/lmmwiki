import {webkit} from 'playwright-core'
import {createState} from './web/dust-engine.mjs'
import {readGalaxyStory} from './web/galaxy-stories.mjs'
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await webkit.launch()
const live=process.env.LIVE
let errors=0
async function check([width,lv,locale,source,mode]){
const height=width===320?568:844,id=[width,lv,locale,source,mode].join('-'),p=await browser.newPage({viewport:{width,height},isMobile:width<768,hasTouch:true,locale,reducedMotion:"reduce"})
p.setDefaultTimeout(9000)
p.on('pageerror',e=>{errors++; console.log(id,"PAGEERROR",e.message)})
if(!live)await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
const s=createState(),n=ROOMS[lv],g=!!(mode&1),sp=!!(mode&2)
s.roomLevel=lv;s.gold=g?(n?.goldCost||999999):0;s.sparkles=sp?(n?.cost||99999):0
const read=mode===0?0:mode===1||mode===3?lv:lv-1
for(let i=1;i<=read;i++)readGalaxyStory(s,i)
const chapters=ROOM_CHAPTERS.filter(c=>c.level<=read)
if(mode===3&&chapters.length){s.roomGrowth.claimed=chapters.map(c=>c.level);s.roomGrowth.decor=s.roomGrowth.claimed.at(-1)}
await p.addInitScript(([s,key,settings])=>{if(sessionStorage.seeded)return;sessionStorage.seeded="1";localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings))},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,introSeen:true}])
const click=async q=>{await p.locator(q).first().tap();await p.waitForTimeout(120)}
const shot=async name=>p.screenshot({path:'/tmp/ux8'+(live?'live':process.env.BEFORE?'before':'local')+'/'+id+'-'+name+'.png'})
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
await click('[data-galaxy-next-story]')
const q=lv===1?'[data-room-memory]':'[data-room-reward="10"]'
const button=p.locator('#modal '+q)
await button.scrollIntoViewIfNeeded()
const height=await button.evaluate(e=>e.getBoundingClientRect().height)
console.log(id,'height',height)
assert.ok(height>=44)
await shot('reader')
await click('#modal '+q)
if(lv===10){
 await p.locator('[data-room-reward="10"]:disabled').waitFor()
 await p.reload({waitUntil:'domcontentloaded'})
 await p.locator('#roomQuestGuide').waitFor()
 assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).roomGrowth.claimed),[10])
}else await p.locator('#modal [data-story-back]').waitFor()
console.log(id,'PASS')
}catch(e){errors++;console.log(id,'FAIL',e.stack.slice(0,380));await shot('error')}finally{await p.close()}
}
import {ROOMS,ROOM_CHAPTERS} from './web/rooms.mjs'
let list=[]
for(const width of [320,402])for(const locale of ['ko','en'])for(const lv of [1,10])list.push([width,lv,locale,'nari',2])
try{while(list.length)await Promise.all(list.splice(0,3).map(check))}finally{await browser.close()}
assert.equal(errors,0)
