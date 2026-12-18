// node scripts/sky-106.mjs ../dustgame > scripts/sky-106.csv
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
const root=resolve(process.argv[2],'web')
assert.equal(JSON.parse(readFileSync(resolve(root,'VERSION.json'))).build,'1.13.81-523ee6b3-public.47')
const load=n=>import(pathToFileURL(resolve(root,n+'.mjs')))
const {createState,restore,level,getDust}=await load('dust-engine')
const {startClock,collectGold,ROOMS}=await load('economy')
const {depart,departSeoul,collectTrip,journal,canVisit,destinations}=await load('star-trips')
const {today,light,seoulSkyOptions,distantSkyOptions,seoulObservationEvents,sky}=await load('constellation')
const {status,editions,seoulNeeds,creditReturn,completedPostcards}=await load('monthly-sky')
const {clearFinishedGoal,completedSkyCount}=await load('sky-planning')
const ui=readFileSync(resolve(root,'dust.mjs'),'utf8')
for(const marker of ['j.trip.duration=Math.max(120,j.trip.duration*2)','j.trip.skyTarget=story.id;j.trip.chosen=true;j.trip.postcardStop=null','monthStatus(state,story,today()).credits>=5','selectedObservation?collected.seoulObservation?.credited:skyTarget?creditReturn','!chosenTrip && light(state,sender,!!letter,day)'])assert(ui.includes(marker))
const byName=new Map(editions.map(st=>[st.name,st]))
const start=Date.parse('2027-01-01T01:00:00+09:00')
const rng=seed=>()=>{let a=seed=(seed+0x9e3779b9)>>>0
 a=Math.imul(a^(a>>>16),0x21f0aaad);a=Math.imul(a^(a>>>15),0x735a2d97)
 return ((a^(a>>>15))>>>0)/4294967296}
const sum=a=>a.reduce((x,y)=>x+y,0)
function init(id='linen',boost=false,room=100,at=start){
 const s=createState(at),p=s.dusts[0],j=journal(s)
 s.roomLevel=room;p.id=id;p.xp=id==='crumb'?0:8
 if(boost){
  s.decorations=['windchime','basket','blanket','terrarium','postbox']
  s.ownedFurniture=[...s.decorations];s.furnitureLevels=Object.fromEntries(s.decorations.map(k=>[k,10]))
  j.blueprints.fill(true);j.crafted.fill(true);j.placed.fill(true);j.levels.fill(10)
 }
 startClock(s,p,at);return s
}
function targets(s,kind,day){
 return (kind==='seoul'?seoulSkyOptions(day):distantSkyOptions(day)).map(o=>byName.get(o.name)).filter(st=>kind==='seoul'?seoulNeeds(s,st,day).remaining:status(s,st,day).credits<5)
}
// Mirror dust.mjs departure/collection routing; star-trips handles Seoul credits itself.
function launch(s,kind,now,random,st=null,route=null){
 const p=s.dusts[0],lv=level(p.xp),ess=getDust(p.id).essence,day=today(now)
 if(kind==='seoul'){
  const o=seoulSkyOptions(day).find(x=>x.name===st.name)
  return !!o&&departSeoul(s,p,lv,ess,st.id,day,o.hours[0],random,now)
 }
 if(kind==='far'&&(ROOMS[s.roomLevel-1].theme<1||!targets(s,kind,day).includes(st)))return false
 if(!depart(s,p,lv,ess,random,now,kind==='place'?route:null))return false
 const t=journal(s).trip
 if(kind==='far'){
  t.skyTarget=st.id;t.chosen=true;t.postcardStop=null
  t.duration=Math.max(120,t.duration*2);t.end=now+t.duration*1000
 }
 return true
}
function claim(s,now){
 const t=journal(s).trip;if(!t)return false
 const prev=s.life.postcards.length,p=s.dusts[0],sender=getDust(p.id).name,day=today(now)
 const r=collectTrip(s,now,()=>0.9);if(!r)return false
 if(!t.chosen)light(s,sender,s.life.postcards.length>prev,day)
 if(!t.seoulObservation&&(t.skyTarget||!t.chosen))creditReturn(s,sender,day,p.id,t.skyTarget)
 clearFinishedGoal(s,day);return true
}
function totals(s,day){
 const j=journal(s)
 return {returns:s.adventureCount,gold:s.gold-60,sparkles:s.sparkles-6,rock:j.stock[0],olivine:j.stock[1],basalt:j.stock[2],
 essence:sum(Object.values(s.materials.essence))-27,postcards:s.life.postcards.length,points:sum(Object.values(s.nightSky?.counts||{})),
 chapters:sum(editions.map(st=>status(s,st,day).credits)),cards:completedPostcards(s,day).length,complete:completedSkyCount(s,day)}
}
let header
function emit(a){
 if(!header){header=Object.keys(a);console.log(header.join(','))}
 console.log(header.map(k=>a[k]).join(','))
}
const reload=(s,n)=>restore(JSON.stringify(s),n)
function checked(s,end){
 assert(!claim(s,journal(s).trip.end-1));assert(claim(s,end))
 const before=JSON.stringify(s);assert(!collectTrip(s,end));assert.equal(JSON.stringify(s),before)
}
function row(test,kind,pet,boost,seed,route,target,day,seconds,loss,a){
 assert.equal(a.rock+a.olivine+a.basalt,a.returns)
 emit({test,kind,pet,boost:Number(boost),seed,route,target,day,seconds,loss,net:a.gold-loss,...a})
}
// Per-return matched checks at identical destinations, with and without a new random postcard.
const day=today(start)
for(const boost of [false,true])for(let i=0;i<3;i++)for(const kind of ['place','random','seoul','far']){
 const s=init('linen',boost),home=structuredClone(s)
 const st=['far','seoul'].includes(kind)?targets(s,kind,day)[0]:null
 const draws=[(i+.5)/3,0,0,0]
 assert(launch(s,kind,start,()=>draws.shift()??0,st,i))
 const t=journal(s).trip,end=t.end
 assert.equal(Math.floor(t.q/2),i);assert(!launch(s,kind,start,()=>0,st,i))
 const b=reload(s,start+1000);checked(b,end)
 const a=totals(reload(b,end),day)
 assert.equal(a.gold,[5,8,10][i]+(boost?9:0));assert.equal(a.postcards,Number(kind==='random'))
 assert.equal(a.sparkles,boost?13+10*a.postcards:0);assert.equal(a.essence,boost?2:0)
 assert.equal(a.chapters,Number(kind!=='place'));assert.equal(a.points,Number(['random','seoul'].includes(kind)))
 row('once',kind,'linen',boost,0,i,st?.id||'',day,t.duration,collectGold(home,1,end).amount||0,a)
}
// Equal budget, no transition delay; per-trip RNG streams isolate route choice from postcard odds.
for(const test of ['five','budget'])for(const pet of ['crumb','linen'])for(const boost of [false,true])for(let seed=1;seed<=20;seed++)for(const kind of ['random','seoul','far','place']){
 const s=init(pet,boost);let now=start
 for(let n=1;n<=(test==='five'?5:200);n++){
  const st=['far','seoul'].includes(kind)?targets(s,kind,day)[0]:null
  if(['far','seoul'].includes(kind)&&!st)break
  const draw=rng((seed*1000003+n*2654435761)>>>0)
  assert(launch(s,kind,now,draw,st,0))
  const end=journal(s).trip.end
  if(end>start+1800000)break // no claim or reward from unfinished trip; loss ends at last successful claim
  checked(s,end);now=end
 }
 const a=totals(s,day)
 assert.equal(a.essence,boost?2*a.returns:0)
 assert.equal(a.sparkles,boost?3*a.returns+10+10*a.postcards:0)
 if(kind!=='random')assert.equal(a.postcards,0)
 if(kind==='place')assert.equal(a.chapters+a.points,0)
 if(kind==='far')assert.equal(a.chapters,a.returns)
 const home=init(pet,boost),loss=collectGold(home,1,now).amount||0
 if(test==='five')assert.equal(a.returns,5)
 row(test,kind,pet,boost,seed,kind==='place'?0:'','',day,(now-start)/1000,loss,a)
}
// Single save across 2027. Always pick the earliest available date per target.
let s=init('crumb',false,10),done=new Set()
for(let d=0;d<365;d++){
 let now=start+86400000*d;const date=today(now)
 for(const kind of ['seoul','far'])for(const st of targets(s,kind,date)){
  assert(!done.has(st.id));const required=seoulNeeds(s,st,date)?.remaining??5
  const before=totals(s,date),ts=now
  for(let i=1;i<=required;i++){
   assert(launch(s,kind,now,()=>.9,st));const end=journal(s).trip.end
   if(i===1)s=reload(s,now+1)
   checked(s,end);now=end;assert.equal(today(now),date)
   assert.equal(status(s,st,date).credits,Math.min(i,5))
   if(kind==='seoul'){const z=seoulNeeds(s,st,date);assert.equal(z.points,Math.min(z.total,i))}
  }
  s=reload(s,now);assert(!launch(s,kind,now,()=>0,st))
  const a=totals(s,date);for(const k in a)a[k]-=before[k]
  assert.equal(a.complete,1);assert.equal(a.cards,1);assert.equal(a.chapters,5);assert.equal(a.postcards,0)
  const home=init('crumb',false,10,ts)
  row('annual',kind,'crumb',false,0,0,st.id,date,(now-ts)/1000,collectGold(home,1,now).amount||0,a)
  done.add(st.id)
 }
}
assert.equal(done.size,88)
const finalDay='2027-12-31',a=totals(s,finalDay)
assert.equal(a.complete,88);assert.equal(a.chapters,440);assert.equal(a.cards,88)
let now=Date.parse(finalDay+'T12:00:00+09:00')
for(let n=0;n<10;n++){assert(launch(s,'random',now,()=>0));now=journal(s).trip.end;checked(s,now)}
s=reload(s,now);const b=totals(s,finalDay)
for(const k of ['complete','chapters','cards','points'])assert.equal(a[k],b[k])
assert.equal(b.gold-a.gold,50);assert.equal(b.rock-a.rock,10)
for(const k in b)b[k]-=a[k]
row('after88','random','crumb',false,0,0,'',finalDay,200,collectGold(init('crumb',false,10,now-200000),1,now).amount||0,b)
assert.equal(b.postcards,1)
for(const kind of ['far','seoul','random']){
 const ts=Date.parse('2027-01-01T23:59:59+09:00')
 let x=init('crumb',false,9,ts),st=kind==='random'?null:targets(x,kind,day)[0]
 if(kind==='far')assert(!launch(x,kind,ts,()=>0,st))
 x.roomLevel=10;assert(launch(x,kind,ts,()=>.8,st))
 x=reload(x,ts+500);const end=journal(x).trip.end;checked(x,end);x=reload(x,end)
 const received=today(end);assert.notEqual(day,received)
 const target=st||byName.get(sky(received)[0])
 assert.equal(status(x,target,received).credits,1);assert.equal(x.monthlySky.entries[target.id].creditDays[0],received)
 if(kind==='seoul'){const ev=seoulObservationEvents(x)[0];assert.equal(ev.day,day);assert.equal(ev.receivedDay,received)}
}

// Full Lv.5 roster. All accessible routes via forced route draw, never forced eligibility.
const {DUSTS}=await load('dust-data')
for(const star of DUSTS){
 const pool=destinations.map((x,i)=>canVisit(x,5,star.essence)?i:-1).filter(i=>i>=0)
 for(const [pos,i] of pool.entries()){
  const results=[]
  for(const kind of ['place','random','seoul','far']){
   const s=init(star.id),p=s.dusts[0];p.xp=8;startClock(s,p,start)
   const home=structuredClone(s)
   const st=['seoul','far'].includes(kind)?targets(s,kind,day)[0]:null
   const ds=[(pos+.5)/pool.length,.9,.9,.9]
   assert(launch(s,kind,start,()=>ds.shift()??.9,st,i))
   const t=journal(s).trip;assert.equal(Math.floor(t.q/2),i)
   checked(s,t.end)
   const a=totals(s,day)
   assert.equal(a.postcards,0)
   results.push([a.gold,a.sparkles,a.rock,a.olivine,a.basalt,a.essence])
   row('roster',kind,star.id,false,0,i,st?.id||'',day,t.duration,collectGold(home,1,t.end).amount||0,a)
  }
  for(const e of results)assert.deepEqual(e,results[0])
 }
}
for(const kind of ['random','place','seoul','far']){
 const st=['far','seoul'].includes(kind)?targets(init(),kind,day)[0]:null
 let s=init('linen',true)
 for(const offset of [0,1800000,86400000]){
  const at=start+offset,tar=st?targets(s,kind,today(at))[0]:null
  assert(launch(s,kind,at,()=>.91,tar,2))
  const t=journal(s).trip,end=at+1800000,before=s.sparkles
  s=reload(s,t.end);checked(s,end)
  assert.equal(s.sparkles-before,offset===1800000?3:13)
 }
}
