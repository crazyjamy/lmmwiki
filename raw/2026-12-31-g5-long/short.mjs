import {chromium} from 'playwright-core'
import {createState,createTempoState} from './web/dust-engine.mjs'
import {convertSky} from './web/one-sky.mjs'
import {defaultPreferences} from './web/player-settings.mjs'
import {encodeSave} from './web/save-files.mjs'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'}),live=process.argv[2]==='live'
async function play(sec,width,boost){
 const p=await b.newPage({viewport:{width,height:820},serviceWorkers:'block'})
 const prefix=live?'playground:':'',key=prefix+'tiny-dust-club-v1'+(live&&sec===90?'':':E'),name=[live?'dev':'local',sec,width].join('-')
 p.setDefaultTimeout(9000);const errors=[];p.on('pageerror',e=>errors.push(e.message))
 const click=async q=>p.locator(q).first().click(),wait=t=>p.waitForTimeout(t),read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 try{
 await p.clock.install();if(!live)await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()})
 await p.goto(live?'https://crazyjamy.github.io/playground/dustgame/'+(sec===90?'':'?tempo=E'):'http://localhost/index.html?tempo=E',{timeout:50000})
 await click('#beginPlaying');await wait(750);await click('#settings')
 const s=convertSky(live&&sec===90?createState():createTempoState());s.roomLevel=10;s.adventureCount=width===375?0:1;s.dusts[0].xp=8
 if(boost){s.roomLevel=100;s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=10}
 const file=encodeSave(s,{...defaultPreferences(),introSeen:true,language:width===360?'en':'ko'})
 await p.setInputFiles('#import',{name:'sample.json',mimeType:'application/json',buffer:Buffer.from(file)});await click('#applyImport');await wait(1800)
 await click('#adventureDoor');await click('[data-trip-mode=chosen]');await click('[data-trip-plan="0"]');await wait(500)
 const available=sec!==90&&width!==375
 assert.equal(await p.locator('[data-field]').count(),available?3:0)
 await click('[data-trip-start="0"]');await wait(600)
 const trip=(await read()).starTrips.trip;assert.equal(trip.duration,20);assert(!trip.arrival)
 await p.clock.fastForward(23000);await p.reload();await wait(1500)
 await click('#adventureDoor');await wait(500)
 if(await p.locator('#modal [data-trip-tab=discover].action-accent').count())await click('#modal [data-trip-tab=discover].action-accent')
 await click('[data-trip-collect]');await wait(900);await p.reload();await wait(1600)
 const r=await read();assert.equal(r.gold,65);assert.deepEqual(r.starTrips.stock,[1,0,0])
 await click('#adventureDoor');await click('[data-trip-mode=chosen]');await wait(500)
 assert.equal(await p.locator('[data-field]').count(),sec===90?0:3)
 assert.deepEqual(errors,[]);console.log(name,'PASS',available,trip.duration,r.gold,r.starTrips.stock,await p.locator('[data-field]').count())
 }catch(e){console.log(name,'FAIL',e.message.slice(0,220),errors,(await p.locator('body').innerText()).slice(-150));await p.screenshot({path:name+'-err.png'})}finally{await p.close()}
}
try{await Promise.all([play(90,390,false),play(70,375,false),play(70,360,false)])}finally{await b.close()}
