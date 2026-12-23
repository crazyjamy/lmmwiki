import {chromium} from 'playwright-core'
import {createState} from './web/dust-engine.mjs'
import {readGalaxyStory} from './web/galaxy-stories.mjs'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'
const browser=await chromium.launch({channel:'chrome'})
try{
for(const [width,height,lv] of [[390,844,9],[320,568,9],[390,844,10],[390,844,100],[390,844,1],[1280,844,9]]){
const p=await browser.newPage({viewport:{width,height},locale:'ko',reducedMotion:'reduce'})
p.setDefaultTimeout(2800)
await p.route('**/*',r=>{let u=new URL(r.request().url()),file=resolve('web','.'+u.pathname);return u.host==='design.test'&&existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()})
let s=createState();s.roomLevel=lv;s.gold=10000;s.sparkles=2050
for(let i=1;i<=(lv===9?8:lv);i++)readGalaxyStory(s,i)
await p.addInitScript(s=>localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s)),s)
let click=async q=>{await p.locator(q).first().click();await p.waitForTimeout(360)}
let shot=async name=>{console.log(width,lv,name,await p.evaluate(()=>{let m=document.querySelector('#modal:not([hidden]) .modal-card')||document.body;return [m.innerText.slice(0,370).replaceAll('\n',' '),...[...document.querySelectorAll('#modal .room-payment-options,#modal .galaxy-stories,#modal .modal-card,#modal .room-unclaimed,#modal .modal-body')].map(e=>[e.className,Math.round(e.getBoundingClientRect().y),Math.round(e.getBoundingClientRect().bottom),e.scrollHeight])]}));await p.screenshot({path:'shots/'+width+'-'+lv+'-'+name+'.png'})}
try{
await p.goto('http://design.test/index.html');if(await p.locator('#beginPlaying').count())await click('#beginPlaying');await click('.navigation [data-page=shop]');await click('.shop-galaxy-line');await shot('shop');await click('.shop-galaxy-fold [data-quest-guide=progress]');await shot('nari')
if(width===390&&lv===9){await click('[data-galaxy-next-story]');await shot('reader');await click('[data-reader-list]');await shot('list')}
else{await click('[data-open-growth-archive]');await shot('archive')}
}catch(e){console.log(e.message.slice(0,340));await shot('error')}
await p.close()
}
}finally{await browser.close()}
