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
 if(!live)await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:(u.pathname==='/trip-duration.mjs'?'test'+sec:'web')+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()})
 await p.goto(live?'https://crazyjamy.github.io/playground/dustgame/'+(sec===90?'':'?tempo=E'):'http://localhost/index.html?tempo=E',{timeout:50000})
 await click('#beginPlaying');await wait(750);await click('#settings')
 const s=convertSky(live&&sec===90?createState():createTempoState());s.roomLevel=10;s.dusts[0].xp=8
 if(boost){s.roomLevel=100;s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=10}
 const file=encodeSave(s,{...defaultPreferences(),introSeen:true,language:width===360?'en':'ko'})
 await p.setInputFiles('#import',{name:'sample.json',mimeType:'application/json',buffer:Buffer.from(file)});await click('#applyImport');await wait(1800)
 const start=Date.now();for(let n=1;n<=3;n++){
 await click('#adventureDoor');await click('[data-trip-mode=chosen]');await click('[data-trip-plan="2"]');await wait(500)
 const expected=sec*(boost?.75:1)
 const info=await p.locator('.trip-destination-summary').innerText();console.log(name,info.replaceAll('\n',' ').slice(0,85));assert(info.includes(String(expected)))
 await p.screenshot({path:name+'-'+n+'-plan.png'})
 await click('[data-trip-start="2"]');await wait(700)
 const trip=(await read()).starTrips.trip;assert.equal(trip.duration,expected)
 await p.reload();await wait(1800)
 assert.equal((await read()).starTrips.trip.end,trip.end)
 await click('#adventureDoor');await wait(Math.max(0,trip.end-Date.now()-1500))
 assert.equal((await read()).gold,60+10*(n-1));assert(!await p.locator('[data-trip-collect]:enabled').count())
 await wait(2650)
 if(await p.locator('#modal [data-trip-tab=discover].action-accent').count())await click('#modal [data-trip-tab=discover].action-accent')
 await click('[data-trip-collect]');await wait(950)
 await p.screenshot({path:name+'-'+n+'-return.png'})
 const a=await read();assert.equal(a.starTrips.trip,null);assert.equal(a.gold,60+10*n);assert.deepEqual(a.starTrips.stock,[0,0,n])
 await p.reload();await wait(1700);assert.equal((await read()).gold,a.gold);assert.deepEqual((await read()).starTrips.stock,a.starTrips.stock);assert.deepEqual(errors,[])
 console.log(name,'PASS',n,expected,a.gold,a.starTrips.stock,a.starTrips.blueprints[2],Date.now()-start)}
 }catch(e){console.log(name,'FAIL',e.message.slice(0,220),errors,(await p.locator('body').innerText()).slice(-150));await p.screenshot({path:name+'-'+n+'-err.png'})}finally{await p.close()}
}
try{await Promise.all([play(70,390,false),play(70,360,true)])}finally{await b.close()}
