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
const height=width===320?568:844,id=[width,lv,locale].join('-'),p=await browser.newPage({viewport:{width,height},locale,reducedMotion:'reduce'})
p.setDefaultTimeout(5000)
p.on('pageerror',e=>console.log(id,'PAGEERROR',e.message))
if(!live)await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
let s=createState();s.roomLevel=lv;s.gold=lv===99?123456789:10000;s.sparkles=lv===99?123456789:2050
for(let i=1;i<=(lv===9?8:lv);i++)readGalaxyStory(s,i)
await p.addInitScript(([s,key,settings])=>{if(!sessionStorage.seeded){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(settings));sessionStorage.seeded='1'}},[s,PREFS_KEY,{...defaultPreferences(true),language:locale,introSeen:true}])
let click=async q=>{await p.locator(q).first().click();await p.waitForTimeout(240)}
let shot=async name=>p.screenshot({path:'/tmp/live3shots/'+id+'-'+name+'.png'})
try{
await p.goto(live||'http://design.test/index.html',{waitUntil:'domcontentloaded',timeout:30000})
await p.locator('.navigation [data-page=shop]').waitFor()
if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying')
let base
for(let name of ['shop','nari','map']){
if(name==='shop'){await click('.navigation [data-page=shop]');await click('.shop-galaxy-line')}
if(name==='nari')await click('.shop-galaxy-fold [data-quest-guide=progress]')
if(name==='map')await click('#missionProgress [data-open-rooms]:not([data-open-growth-archive])')
await shot(name)
const root=name==='shop'?'#main':'#modal'
let c=p.locator(root+' .galaxy-expansion')
if(lv===100){assert.equal(await c.count(),0);continue}
let info=await c.evaluate(e=>{let r=e.querySelector('.room-payment-options').getBoundingClientRect();return [r.top,r.bottom,e.querySelectorAll('canvas').length,[...e.querySelectorAll('button,button *,header,.expansion-gains')].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+1).map(n=>n.tagName+':'+n.textContent),e.innerText]})
console.log(id,name,...info.slice(0,4))
assert.equal(info[2],1);assert.equal(info[3].length,0)
if(locale==='en')assert.doesNotMatch(info[4],/[가-힣]/)
if(name==='nari')assert.ok(info[1]<=height)
await click(root+' .galaxy-expansion summary')
const txt=await c.innerText()
if(locale==='en')assert.doesNotMatch(txt,/[가-힣]/)
if(!base)base=txt
assert.equal(txt,base)
await click(root+' .galaxy-expansion summary')
if(source===name){
let currency=lv===99?'sparkles':'gold'
await click(root+' [data-upgrade-room='+currency+']')
await p.locator(root+' [data-growth-result]').waitFor()
await shot('result')
await p.reload({waitUntil:'domcontentloaded'});await p.locator('.navigation').waitFor()
const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
assert.equal(saved.roomLevel,lv+1)
if(lv===9)assert.equal(saved.gold,280)
console.log(id,'saved',saved.roomLevel,saved.gold,saved.sparkles)
break
}
}
}catch(e){errors++;console.log(id,'FAIL',e.message.slice(0,420));await shot('error')}finally{await p.close()}
}
try{let list=[[320,9,'ko'],[390,10,'ko'],[320,9,'en'],[320,10,'en'],[320,99,'en'],[320,99,'ko','map'],[1280,9,'ko','shop'],[390,9,'ko','nari'],[1280,10,'en'],[390,100,'ko'],[320,1,'ko']];while(list.length)await Promise.all(list.splice(0,3).map(check))}finally{await browser.close()}
process.exitCode=errors?1:0
