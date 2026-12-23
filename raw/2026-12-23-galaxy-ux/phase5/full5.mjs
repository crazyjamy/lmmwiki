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
for(let i=2;i<=44;i++)s.dusts.push({...s.dusts[0],uid:i,id:i===2?'pink':i===3?'violet':i===4?'puff':'soot',stored:i>4});s.nextUid=45
await p.addInitScript(([s,key,settings])=>{if(!sessionStorage.seeded){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings));sessionStorage.seeded='1'}},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,introSeen:true}])
let click=async q=>{await p.locator(q).first().scrollIntoViewIfNeeded();await p.waitForTimeout(100);await p.locator(q).first().click();await p.waitForTimeout(380)}
let shot=async name=>p.screenshot({path:(live?'/tmp/ux5live/':'/tmp/ux5local/')+id+'-'+name+'.png'})
try{
await p.goto(live||'http://design.test/index.html',{waitUntil:'domcontentloaded',timeout:30000})
await p.locator('.navigation [data-page=shop]').waitFor()
if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying')
const map='#roomList',plan='[data-story-section="galaxy-plan"]',back='#modal [data-story-back]'
await click('#roomQuestGuide')
console.log((await p.locator('#modal').innerText()).slice(0,250))
await click('#modal [data-next-goal]')
await click('#modal [data-open-rooms]')
await p.locator('#roomList').waitFor()
await shot('map')
await click('[data-story-back]')
assert.ok((await p.locator('#modal').innerText()).includes('보관함도 가득'))
console.log('PASS full storage back')
}finally{await p.close()}
}
try{await check([390,2,'ko','full'])}finally{await browser.close()}
