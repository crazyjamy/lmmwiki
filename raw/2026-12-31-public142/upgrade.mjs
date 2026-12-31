import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'}),root='https://crazyjamy.github.io/dustgame/',key='tiny-dust-club-v1',local=process.argv[2]==='candidate'
const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'})
let updated=false
const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(12000)
await p.route('**/*',r=>{
 const u=new URL(r.request().url())
 if(!u.href.startsWith(root))return r.abort()
 const file=u.pathname.slice('/dustgame/'.length)||'index.html'
 if(local&&updated)return r.fulfill({path:'web/dist/'+file,...file.endsWith('.mjs')?{contentType:'text/javascript'}:{}})
 return r.continue()
})
const click=q=>p.locator(q).first().click(),wait=ms=>p.waitForTimeout(ms),read=k=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),k)
try{
 await p.goto(root);await click('#beginPlaying');await wait(1400)
 const old=await read(key);assert(old&&!old.tempo);assert(!await read(key+':E'))
 updated=true
 await p.goto(root+'?tempo=E&dev=1');await click('#beginPlaying');await wait(1200)
 assert.equal(await p.locator('#openPracticeMode').count(),0)
 assert.equal((await read(key+':E')).tempo.version,1)
 assert.deepEqual(await read(key),old)
 await click('#glowTrigger');await wait(500)
 const pending=(await read(key+':E')).pending;assert.equal(pending.end-pending.start,5000)
 await p.reload();await wait(1000)
 assert.equal((await read(key+':E')).pending.end,pending.end)
 await wait(5500);const newer=await read(key+':E');assert.equal(newer.dusts.length,2)
 await p.goto(root);await wait(1600)
 const back=await read(key);assert(!back.tempo);assert.equal(back.gold,old.gold);assert.equal(back.sparkles,old.sparkles);assert.deepEqual(back.dusts.map(d=>[d.id,d.xp]),old.dusts.map(d=>[d.id,d.xp]))
 assert.deepEqual(await read(key+':E'),newer);assert.deepEqual(errors,[])
 console.log('PASS',local?'141 to 142':'public 142',old.dusts.length,newer.dusts.length,back.dusts.length)
}finally{await b.close()}
