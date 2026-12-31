import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
const root='https://crazyjamy.github.io/dustgame/',base='tiny-dust-club-v1',key=base+':E:launch',live=process.argv[2]==='live'
async function play(mode,width){
 const p=await browser.newPage({viewport:{width,height:820},serviceWorkers:'block'})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 let updated=false
 await p.route('**/*',r=>{
  const url=new URL(r.request().url())
  if(!url.href.startsWith(root))return r.abort()
  if(updated&&live)return r.continue()
  const f=url.pathname.slice('/dustgame/'.length)||'index.html'
  return r.fulfill({path:(updated?'web/dist/':'old/')+f,...f.endsWith('.mjs')?{contentType:'text/javascript'}:{}})
 })
 const click=q=>p.locator(q).first().click(),wait=t=>p.waitForTimeout(t),read=k=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),k)
 const old=()=>p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('tiny-dust-')&&!k.includes(':E:launch'))))
 p.setDefaultTimeout(15000)
 try{
 for(const q of mode==='both'?['','?tempo=E']:mode==='legacy'?['']:mode==='E'?['?tempo=E']:[]){
  await p.goto(root+q);await click('#beginPlaying');await wait(800);await click('#glowTrigger');await wait(6200)
  const a=await read(base+(q?':E':''));assert.equal(a.dusts.length,2)
 }
 const previous=mode==='fresh'?{}:await old();await p.goto('about:blank');updated=true
 const alias=mode==='E'||mode==='both'
 await p.goto(root+(alias?'?tempo=E':''));await wait(600)
 assert.equal(p.url(),root)
 await click('#beginPlaying');await wait(1100)
 const fresh=await read(key);assert.equal(fresh.tempo.version,1);assert.equal(fresh.dusts.length,1);assert.equal(fresh.gold,60);assert(!fresh.pending);assert(!fresh.tempo.freeUsed)
 await click('#glowTrigger');await wait(450);const pending=(await read(key)).pending
 assert.equal(pending.end-pending.start,5000)
 await p.reload();await wait(950);assert.equal((await read(key)).pending.end,pending.end)
 await wait(5400);assert.equal((await read(key)).dusts.length,2)
 await p.goto(root+(alias?'':'?tempo=E'));await wait(1300)
 const after=await read(key)
 assert.equal(after.dusts.length,2);assert(after.tempo.freeUsed);assert.equal(p.url(),root)
 assert.deepEqual(await old(),previous);assert.deepEqual(errors,[])
 console.log(mode,width,'PASS',fresh.dusts.length,after.dusts.length,after.tempo.freeUsed)
 }catch(e){console.log(mode,'FAIL',e.message.slice(0,160),errors);process.exitCode=1}finally{await p.close()}
}
try{await Promise.all(['fresh','legacy','E','both'].map((m,i)=>play(m,[360,390,412,1280][i])))}finally{await browser.close()}
