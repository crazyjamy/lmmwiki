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
 const s=convertSky(live&&sec===90?createState():createTempoState());s.roomLevel=10;s.adventureCount=1;s.dusts[0].xp=8
 if(boost){s.roomLevel=100;s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=10}
 const file=encodeSave(s,{...defaultPreferences(),introSeen:true,language:width===360?'en':'ko'})
 await p.setInputFiles('#import',{name:'sample.json',mimeType:'application/json',buffer:Buffer.from(file)});await click('#applyImport');await wait(1800)
 await click('#adventureDoor');await click('[data-trip-mode=chosen]');await click('[data-trip-plan="2"]');await wait(500)
 const btn=p.locator('[data-field="'+sec+'"]')
 await btn.locator('xpath=ancestor::details').locator('summary').click()
 await btn.click();await wait(500)
 await p.screenshot({path:name+'-plan.png'})
 await click('[data-long-start]');await wait(1100)
 const trip=(await read()).starTrips.trip
 assert.equal(trip.duration,sec*60)
 await p.reload();await wait(1500);await click('#adventureDoor');await wait(450)
 assert.equal((await read()).starTrips.trip.end,trip.end)
 assert(!await p.locator('[data-trip-collect]:enabled').count())
 await p.screenshot({path:name+'-away.png'})
 await p.goto('about:blank')
 await p.clock.fastForward((sec*60+300)*1000)
 await p.goto(live?'https://crazyjamy.github.io/playground/dustgame/?tempo=E':'http://localhost/index.html?tempo=E');await wait(1600)
 assert.equal((await read()).starTrips.trip.end,trip.end)
 await click('#adventureDoor');await wait(600)
 if(await p.locator('#modal [data-trip-tab=discover].action-accent').count())await click('#modal [data-trip-tab=discover].action-accent')
 await p.screenshot({path:name+'-ready.png'})
 await click('[data-trip-collect]');await wait(1600)
 await p.screenshot({path:name+'-return.png'})
 await p.reload();await wait(1300)
 const r=await read();assert.equal(r.gold,70);assert.equal(r.starTrips.trip,null);assert.equal(r.starTrips.stock[2],sec===30?2:sec===120?3:4);assert.deepEqual(errors,[])
 console.log(name,'PASS',r.gold,r.starTrips.stock)
 }catch(e){console.log(name,'FAIL',e.message.slice(0,220),errors,(await p.locator('body').innerText()).slice(-150));await p.screenshot({path:name+'-err.png'})}finally{await p.close()}
}
try{await Promise.all([play(30,390,false),play(120,360,true),play(480,412,false)])}finally{await b.close()}
