import {collectAllGold} from './web/economy.mjs'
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
 const base=await read()
 const projection=structuredClone(base),receipt=collectAllGold(projection,Date.now())
 assert(receipt.ok)
 await p.locator('#fairyCollect').dblclick({delay:60})
 await wait(1200)
 const done=await read()
 console.log(n,'moa',receipt.amount,done.gold-base.gold,done.sparkles-base.sparkles,'expected sparkles',receipt.sparkles)
 assert.deepEqual(sig(done),sig(projection))
 assert.equal(await p.locator('.drop-thanks').count(),0)
 await p.reload();await wait(1700)
 const reloaded=await read()
 assert.deepEqual(sig(done),sig(reloaded))
 assert.deepEqual(done.moaGold,reloaded.moaGold)
 assert.deepEqual(errors,[])
 console.log(n,'OK')
 }catch(e){console.log(n,'FAIL',e.message.slice(0,220),errors);await p.screenshot({path:'err'+n+'.png'})}finally{await p.close()}
}
try{await Promise.all([3,6,12,30,50].map(run))}finally{await browser.close()}
