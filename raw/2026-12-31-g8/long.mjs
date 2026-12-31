import {chromium} from 'playwright-core'
import {dropDailySparkles,autoCollectDailySparkles} from './web/daily-sparkles.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const browser=await chromium.launch({channel:'chrome',args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']})
async function run(n){
 const width=({3:360,6:390,12:390,30:1280,50:1280})[n],p=await browser.newPage({viewport:{width,height:820},serviceWorkers:'block'})
 const wait=t=>p.waitForTimeout(t),read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('playground:tiny-dust-club-v1:E')))
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(14000)
 const file='model'+n+'.json',model=JSON.parse(fs.readFileSync(file)).data
 try{
 await p.goto('https://crazyjamy.github.io/playground/dustgame/?tempo=E',{timeout:60000})
 await p.click('#beginPlaying');await wait(850);await p.click('#settings');await p.setInputFiles('#import',file);await p.click('#applyImport');await wait(2000)
 const before=await read()
 const sig=s=>[s.gold,s.sparkles,s.roomLevel,s.dusts.map(d=>[d.uid,d.id,d.stored,d.xp,d.readStories]),s.starTrips.stock,s.materials]
 console.log(n,'import',before.roomLevel,before.dusts.length,model.dusts.length,model.pending?.id,await p.locator('body').innerText().then(x=>x.slice(-120).replaceAll('\n',' ')))
 const expected=structuredClone(model)
 dropDailySparkles(expected)
 const jar=autoCollectDailySparkles(expected)
 console.log(n,'jar',jar.amount,before.sparkles-model.sparkles)
 assert.deepEqual(sig(before),sig(expected))
 if(await p.locator('.mature-home-note button').count())await p.locator('.mature-home-note button').click()
 assert.deepEqual(sig(before)[3].slice(0,model.dusts.length),sig(model)[3])
 if(await p.locator('#modal .close:visible').count())await p.click('#modal .close')
 await wait(1100)
 await p.screenshot({path:'room'+n+'.png'})
 if(!process.env.FAST){
 const data=await p.evaluate(async()=>{
 const start=performance.now(),events=[],seen=new Set();let last=[]
 while(performance.now()-start<300000){
  const now=[...document.querySelectorAll('.room-dust:is(.reunion-star,.light-friend,[data-playing-at])')].map(el=>[el.dataset.dust,el.dataset.playingAt||(el.matches('.reunion-star')?'reunion':'light')])
  for(const [uid,id] of now)if(!last.some(x=>x[0]===uid&&x[1]===id)){events.push([Math.round(performance.now()-start),uid,id]);seen.add(uid)}
  last=now;await new Promise(r=>setTimeout(r,100))
 }
 return {events,participants:seen.size,hidden:document.hidden}
 })
 fs.writeFileSync('idle'+n+'.json',JSON.stringify(data));console.log(n,'idle',data.events.length,data.participants,data.hidden)
 }
 await p.locator('#roomQuestGuide').press('Enter');await wait(700)
 console.log(n,'guide',(await p.locator('#modal').innerText()).slice(0,110).replaceAll('\n',' '))
 await p.click('#modal .close');await wait(800)
 await p.click('nav [data-page="collection"]');await p.click('#collection-tab-stories');await wait(650)
 console.log(n,'bonus',await p.locator('[data-volume^=journal-]').count());assert.equal(await p.locator('.shelf-book:not([data-volume^=journal-])').count(),163)
 await p.click('#volume-star-crumb');await p.click('[data-reader-list]');await wait(500)
 await p.screenshot({path:'toc'+n+'.png'})
 const s=await read();await p.reload();await wait(1800);const a=await read()
 assert.deepEqual(sig(a),sig(s));assert.deepEqual(errors,[])
 console.log(n,'reload OK',a.gold,a.sparkles,a.dusts.filter(d=>!d.stored).length,a.dusts.filter(d=>d.stored).length)
 }catch(e){console.log(n,'FAIL',e.message.slice(0,220),errors);await p.screenshot({path:'err'+n+'.png'})}finally{await p.close()}
}
try{await Promise.all([3,6,12,30,50].map(run))}finally{await browser.close()}
