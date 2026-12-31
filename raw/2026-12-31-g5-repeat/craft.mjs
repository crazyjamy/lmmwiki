import {depart,collectTrip} from './web/star-trips.mjs'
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
 await p.goto(live?'https://crazyjamy.github.io/playground/dustgame/'+(sec===90?'':'?tempo=E'):'http://localhost/index.html?tempo=E',{timeout:50000})
 await click('#beginPlaying');await wait(750);await click('#settings')
 const s=convertSky(live&&sec===90?createState():createTempoState(Date.now()-300000));s.roomLevel=10;s.dusts[0].xp=8
 if(boost){s.roomLevel=100;s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=10}
 for(let n=0;n<3;n++){
  const t=Date.now()-260000+80000*n
  assert(depart(s,s.dusts[0],5,'moon',()=>0,t,2))
  if(n<2)assert(collectTrip(s,t+s.starTrips.trip.duration*1000,()=>0))
 }
 const file=encodeSave(s,{...defaultPreferences(),introSeen:true,language:width===360?'en':'ko'})
 await p.setInputFiles('#import',{name:'sample.json',mimeType:'application/json',buffer:Buffer.from(file)});await click('#applyImport');await wait(1800)
 await click('#adventureDoor');await wait(700)
 if(await p.locator('#modal [data-trip-tab=discover].action-accent').count())await click('#modal [data-trip-tab=discover].action-accent')
 await click('[data-trip-collect]');await wait(3500)
 const a=await read();assert.equal(a.gold,90);assert.deepEqual(a.starTrips.stock,[0,0,3])
 const button=p.locator('[data-trip-craft="2"]').first()
 await button.scrollIntoViewIfNeeded()
 await p.screenshot({path:'craft-'+width+'-before.png'})
 await button.click();await wait(1300)
 await p.screenshot({path:'craft-'+width+'-after.png'})
 await p.reload();await wait(1800)
 const after=await read()
 assert.equal(after.gold,90);assert.deepEqual(after.starTrips.stock,[0,0,0])
 assert(after.starTrips.crafted[2]);assert.equal(after.starTrips.trip,null);assert.deepEqual(errors,[])
 console.log(name,'PASS',after.gold,after.starTrips.stock,after.starTrips.crafted,after.starTrips.placed)
 }catch(e){console.log(name,'FAIL',e.message.slice(0,220),errors,(await p.locator('body').innerText()).slice(-150));await p.screenshot({path:'craft-'+width+'-err.png'})}finally{await p.close()}
}
try{await Promise.all([play(70,390,false),play(70,360,true)])}finally{await b.close()}
