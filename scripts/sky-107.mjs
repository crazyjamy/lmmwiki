// node scripts/sky-107.mjs ../dustgame > scripts/sky-107.csv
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
  t.duration=Math.max(floor,t.duration*factor);t.end=now+t.duration*1000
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
 emit({floor,factor,test,kind,pet,boost:Number(boost),seed,route,target,day,seconds,loss,net:a.gold-loss,...a})
}
const day=today(start)
// Equal budget, no transition delay; per-trip RNG streams isolate route choice from postcard odds.
let floor,factor
for([floor,factor] of [[120,2],[90,2],[90,1.5],[60,1.5]])for(const test of ['five','budget'])for(const pet of ['crumb','linen'])for(const boost of [false,true])for(let seed=1;seed<=20;seed++)for(const kind of ['far']){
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
