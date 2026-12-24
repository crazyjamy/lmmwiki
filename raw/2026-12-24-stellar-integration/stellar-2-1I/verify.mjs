// 별이 머무는 곳 2-1I. 합성 상태와 가격 모형 전용. 저장소에는 쓰지 않는다.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {createState,restore} from '../dustgame/web/dust-engine.mjs'
import {DUSTS} from '../dustgame/web/dust-data.mjs'
import {goldAmount,goldInterval,collectGold,collectAllGold,startClock,goldProduction,lockProduction,FURNITURE} from '../dustgame/web/economy.mjs'
import {ROOMS} from '../dustgame/web/rooms.mjs'
import {depart,collectTrip,journal,workshop} from '../dustgame/web/star-trips.mjs'
import {completeObservation,completeCompanionFarewell,inviteStar} from '../dustgame/web/star-lifecycle.mjs'
import {giveStarGift} from '../dustgame/web/star-gifts.mjs'
import {isAway} from '../dustgame/web/adventures.mjs'
import {validateZones} from '../dustgame/web/galaxy-zones.mjs'
import {syncReceiver} from '../dustgame/web/receiver.mjs'
const T=Date.parse('2026-12-24T10:00:00+09:00'),day=86400000,encode=JSON.stringify
const report=[],test=(label,fn)=>{const note=fn();report.push([label,note||'통과']);console.log('✓',label,note||'')}
function fixture(n){
 const s=createState(T)
 s.roomLevel=100
 s.dusts=Array.from({length:n},(_,i)=>{
 const d={uid:i+1,id:DUSTS[i%50].id,xp:10,readStories:[0,1,2,3,4],stored:false,nickname:'별'+(i+1),zone:i%11}
 startClock(s,d,T);return d})
 s.nextUid=n+1
 return s
}
function read(s,t=T){return restore(encode(s),t)}
// 새 화면은 별도 UID 목록만 돌려준다. 저장 원문과 보관 여부를 바꾸지 않는다.
function display(s,limit,prior=[]){
 const owned=s.dusts.filter(d=>!d.stored).map(d=>d.uid)
 const ids=[...new Set([...prior,s.selectedUid,...owned])].filter(id=>owned.includes(id)).slice(0,limit)
 return {ids,visible:ids.filter(id=>!isAway(s,id)),reserved:ids.filter(id=>isAway(s,id))}
}
function round(s,t=T){
 const restored=read(s,t),snap=encode(restored)
 for(const n of [3,6,3]){const v=display(restored,n);assert(v.ids.length<=n);assert.equal(encode(restored),snap)}
 assert.deepEqual(JSON.parse(encode(read(restored,t))),JSON.parse(snap));return restored
}
test('첫 저장',()=>{let s=round(createState(T));assert.equal(s.dusts.length,1);assert.equal(s.gold,60);assert.equal(s.sparkles,6)})
test('11공간 · 50종 · 51개체 · 선물과 친구',()=>{
 let s=fixture(51);s.zones={current:10,names:{0:'처음',10:'작은 집'},furniture:{rug:10}}
 s.ownedFurniture=FURNITURE.map(f=>f.id);s.decorations=s.ownedFurniture.slice(0,7)
 s.dusts[4].stored=true;s.selectedUid=51;s.roomPositions.dust[51]={x:46,y:51};s.life.pairs=['1:51']
 journal(s).stock[0]=3;assert(giveStarGift(s,51,0,T).ok)
 const r=round(s);validateZones(r)
 for(const key of ['roomPositions','zones','ownedFurniture','decorations','starGifts'])assert.deepEqual(r[key],s[key])
 assert.deepEqual(r.life.pairs,s.life.pairs);assert.equal(r.dusts.length,51);assert.equal(r.dusts[4].stored,true)
 assert.equal(new Set(r.dusts.map(d=>d.id)).size,50)
 assert.deepEqual(r.dusts.map(d=>[d.uid,d.id,d.nickname,d.zone,d.readStories]),s.dusts.map(d=>[d.uid,d.id,d.nickname,d.zone,d.readStories]))
 assert(display(r,3).ids.includes(51));assert(!display(r,6).ids.includes(5));assert(!giveStarGift(r,51,0,T).ok)
 assert.deepEqual(r.finalObservations,{});return '솔라 UID 1·51 구분, 활성 7개 보전'
})
test('첫 관측 · 전원 배웅 · 동일 UID 재초대',()=>{
 let s=fixture(1);const a=[{available:true,read:true,kind:'growth',section:'growth',key:'1',title:'처음',body:'기억'}]
 assert(completeObservation(s,1,a,T));assert(completeCompanionFarewell(s,1,a,T))
 let r=round(s);assert.equal(r.dusts.length,0);assert.equal(display(r,6).ids.length,0)
 assert(inviteStar(r,1,T+day).ok);assert(!inviteStar(r,1,T+day).ok);assert.equal(r.dusts[0].nickname,'별1');assert.equal(r.finalObservations.crumb.oldUid,1)
})
test('진행 중 탄생 · 보관',()=>{let s=fixture(7);s.pending={id:'pink',end:T+8000,mode:'random'};s.dusts[2].stored=true;let r=round(s);assert.deepEqual(s.pending,r.pending);assert.equal(r.nextUid,8)})
test('비정상 중복 UID 거부',()=>{let s=fixture(2);s.dusts[1].uid=1;assert.throws(()=>read(s),/invalid dusts/)})
test('예약석 · 귀환 경계 · 재수령 방지',()=>{
 let s=fixture(6);assert(depart(s,s.dusts[0],6,'leaf',()=>0,T,0));const {end}=s.starTrips.trip
 let r=round(s,end-1);assert.deepEqual(display(r,3,[1,2,3]).reserved,[1]);assert(!collectTrip(r,end-1,()=>0))
 assert(collectTrip(r,end,()=>0));const gold=r.gold
 r=read(r,end+day*30);assert(!collectTrip(r,end+day*30,()=>0));assert.equal(r.gold,gold);assert.equal(r.starTrips.stock[0],1);assert.equal(r.adventureCount,1)
})
test('골드 소수 잔액 · 생산 도중 저장',()=>{
 let s=fixture(1),d=s.dusts[0];d.pricedUnits=71
 const t=T+45432;lockProduction(s,d,t);let r=round(s,t)
 for(let k of ['pricedUnits','pricedCycles','goldAt','goldRemaining','goldBanked'])assert.equal(d[k],r.dusts[0][k])
 assert.deepEqual(goldProduction(r,r.dusts[0],t),goldProduction(s,d,t));assert(collectGold(r,1,t).ok);assert.equal(r.dusts[0].pricedUnits,71);assert(!collectGold(r,1,t).ok)
})
test('모아 분할 수령 · 재시작',()=>{
 let s=fixture(3);s.roomLevel=20;s.fairyOwned=true
 const t=T+1800000,a=read(s,t);collectAllGold(a,t)
 collectGold(s,1,t);let r=round(s,t);assert.deepEqual(r.moaGold,s.moaGold);collectAllGold(r,t);assert.equal(r.gold,a.gold);assert(!collectAllGold(r,t).ok);return '일괄·분할 합계 '+a.gold
})
test('수신기 부분 주기',()=>{let s=fixture(1);s.ownedFurniture=['musicbox'];s.decorations=['musicbox'];s=read(s);syncReceiver(s,T+155555);assert.equal(s.receiver.elapsed,155555);let r=round(s,T+155555);assert.deepEqual(r.receiver,s.receiver);assert.equal(syncReceiver(r,T+300000,true),1);assert.equal(syncReceiver(r,T+300000,true),0)})
test('무파견 제작과 지정 탐험',()=>{
 const s=createState(T);journal(s)
 for(let k=0;k<3;k++)assert(workshop(s,'buy',0))
 assert(!workshop(s,'craft',0));assert.equal(s.starTrips.stock[0],3)
 assert(depart(s,s.dusts[0],1,'leaf',()=>0,T,0));assert(collectTrip(s,s.starTrips.trip.end,()=>0));assert(workshop(s,'craft',0))
 return '재료 3개만으로 제작 불가, 도안 임무 귀환 후 제작 가능'
})
test('날짜 변경 직전 및 직후 수령',()=>{
 const t=T+14*3600000;let s=fixture(1);s.roomLevel=10;s.fairyOwned=true
 let a=collectGold(s,1,t-1);assert(a.ok);let r=read(s,t);assert(!collectGold(r,1,t).ok);assert(collectGold(r,1,t+1800000).ok)
})
test('모두 파견 중 또는 모두 보관 중',()=>{
 let s=fixture(1);assert(depart(s,s.dusts[0],6,'leaf',()=>.3,T,0));let r=round(s);assert.equal(display(r,3).visible.length,0);assert.equal(display(r,3).reserved.length,1)
 let b=fixture(3);b.dusts.forEach(d=>d.stored=true);assert.equal(display(round(b),6).ids.length,0)
})
const rates=[0],cost=[0,0],sol={id:'crumb',xp:4}
for(let l=1;l<=100;l++){
 let s=createState(T);s.roomLevel=l;rates[l]=goldAmount(s,sol);assert.equal(goldInterval(s,sol),20000)
 if(l>1)cost[l]=Math.max(cost[l-1],Math.round(ROOMS[l-1].goldCost*(l<=10?1:l<=25?.65:.35)))
}
const schedules=['주 1일','주 2일','매일 1회','매일 3회','매일 6회','30일 간격','90일 간격']
const schemes=['개체비례','V 구간','7일 적립','30일 적립','경과일 적립','경과일 단건']
function visits(k,d){return [+(d%7===0),+(d%7<2),1,3,6,+(d%30===0),+(d%90===0)][k]}
function simulate(n,k,m,moa=false){
 let l=1,g=60,income=0,spent=0,bonus=0,paid=0,pending=0,hits=0,bank=0,log=[],milestones={},maxStep=0
 for(let d=0;d<365;d++){
  let cnt=visits(k,d)
  // 적립 후보는 첫날 5분, 이후 매 경과일 30분 분량을 당시 레벨로 가격 확정.
  if(m>=2){
   const cap=[0,0,7,30,Infinity,Infinity][m]
   if(bank<cap){pending+=(d===0?15:90)*12*rates[l];bank++}
  }
  for(let j=0;j<cnt;j++){
   hits++
   const cycles=d===0&&j===0?15:90
   const gross=m===0?cycles*n*rates[l]:m===1?cycles*[12,3,3,2,2,2][j]*rates[l]:pending
   const extra=moa&&j===0&&l<100?Math.floor(gross/4):0
   income+=gross;bonus+=extra;g+=gross+extra;pending=0;bank=0
   const before=l
   while(l<100&&g>=cost[l+1]){
    l++;g-=cost[l];spent+=cost[l];milestones[l]=d+1
    if(m===5)break
   }
   maxStep=Math.max(maxStep,l-before);paid+=+(gross>0)
  }
  assert.equal(g,60+income+bonus-spent)
  if([1,30,90,180,365].includes(d+1))log.push({n,pattern:schedules[k],model:schemes[m],moa:+moa,day:d+1,level:l,gold:g,income,bonus,spent,pending,hits,paid,maxStep,lv80:milestones[80]||null,lv100:milestones[100]||null,discovered:Math.min(50,n+Math.floor(d/4))})
 }
 return log
}
const rows=[]
for(let k=0;k<schedules.length;k++)for(let m=0;m<schemes.length;m++)for(let moa of [false,true]){
 const a=simulate(3,k,m,moa),b=simulate(6,k,m,moa)
 rows.push(...a,...b)
 if(m>0)assert.deepEqual(a.map(x=>x.level),b.map(x=>x.level))
}
const year=rows.filter(x=>x.day===365&&x.n===3&&!x.moa)
console.table(schemes.map(model=>Object.fromEntries([['모형',model],...year.filter(x=>x.model===model).map(x=>[x.pattern,x.level])])))
console.log('비례 6',rows.filter(x=>x.day===365&&x.n===6&&!x.moa&&x.model===schemes[0]).map(x=>x.level))
console.log('모아',rows.filter(x=>x.day===365&&x.n===3&&x.moa&&x.model===schemes[4]).map(x=>[x.level,x.bonus]))
console.log('경과일',year.filter(x=>x.model===schemes[4]).map(x=>[x.maxStep,x.pending,x.income,x.gold]))
// 4일 발견과 하루 1종의 차이. 날짜는 시작을 0으로 둔 경과일.
const gates=[3,5,8,10,15,20,50].map(goal=>({goal,daily:Math.max(0,goal-3),three:Math.max(0,goal-3)*4,six:Math.max(0,goal-6)*4}))
// 제안 구간에서 첫 묶음의 분할 및 이월 검증
function price(parts){
 let used=0,units=0
 for(let n of parts)for(let j=0;j<n;j++)units+=(used++<90?12:used<=270?3:2)
 return units
}
test('구간 단가 · 분할 540주기',()=>{assert.equal(price([540]),2160);assert.equal(price([540]),price([1,89,1,180,269]));assert.equal(price([6]),72)})
test('도안 획득 전 제작 재료 3개',()=>{
 for(let k=0;k<3;k++){
  let s=createState(T);journal(s);s.sparkles=100;s.gold=100
  for(let j=0;j<3;j++)assert(workshop(s,'buy',k))
  assert.equal(workshop(s,'craft',k),false)
 }
})
// 정규화 이전 개체 시계의 잠재 가치를 공통 생산과 비교한다. 지급은 수행하지 않는다.
let existing=[]
for(let n of [1,3,6,12,30,50,100,200]){
 let s=fixture(n);const cutoff=T+1800000
 const legacy=s.dusts.reduce((v,d)=>v+goldProduction(s,d,cutoff).amount,0)
 existing.push({n,legacy,common:90*12*rates[100],next:90*3*rates[100]})
}
console.table(existing)
const csv=(name,data)=>writeFileSync(name,'\uFEFF'+[Object.keys(data[0]),...data.map(Object.values)].map(r=>r.join(',')).join('\n')+'\n')
csv('economy.csv',rows);csv('legacy.csv',existing);csv('discovery.csv',gates)
import {furnitureQuest} from '../dustgame/web/furniture-quests.mjs'
const blocks=[]
test('무파견 · 관측소 미완주 · 50종 발견',()=>{
 let s=fixture(50);s.collectionBook.discovered=DUSTS.map(x=>x.id);s.roomMemory.claimed=true
 for(const {id,name} of FURNITURE){const r=furnitureQuest(s,id);if(!r.ready)blocks.push([name,r.condition])}
 assert.equal(blocks.length,5);return blocks.map(x=>x[0]).join(' · ')
})
test('모든 별이 떠난 뒤 수신기',()=>{
 const s=fixture(1);s.ownedFurniture=['musicbox'];s.decorations=['musicbox'];const r=read(s)
 assert(depart(r,r.dusts[0],6,'leaf',()=>0,T,0))
 const t=r.starTrips.trip.end+1800000
 const g=goldProduction(r,r.dusts[0],t)
 assert(g.amount>0);assert.equal(syncReceiver(r,t,true),0);assert(!collectGold(r,1,t).ok)
 return '귀환 미확인 상태에서 골드 생산과 수신기 적립의 판정이 다름'
})
const sensitivity=[]
// 별도 비교. Lv.1 비콘, 포드와 시계만 자격을 갖춘 즉시 사용하는 고정 세트.
for(const n of [3,6])for(const period of [1,4])for(const gate of [3,5])for(const cadence of [1,2,3])for(const reserve of [false,true]){
 let s=createState(T),bank=0,stash=0,first={},money=6000
 for(let d=0;d<365;d++){
  const count=Math.min(50,n+Math.floor(d/period))
  s.collectionBook.discovered=DUSTS.slice(0,count).map(x=>x.id)
  const go=visits(cadence,d)
  function bundle(){return Math.floor((d?1800000:300000)/goldInterval(s,sol))*Math.round(100*goldAmount(s,sol))}
  if(reserve)stash+=bundle()*12
  for(let j=0;j<go;j++){
    money+=reserve?stash:bundle()*(j===0?12:3);stash=0
    while(s.roomLevel<100&&money>=100*cost[s.roomLevel+1])money-=100*cost[++s.roomLevel]
    for(const id of ['lamp','cushion','hourglass','bookshelf','workbench']){
     if(first[id])continue
     if((id==='cushion'&&gate===3)?s.roomLevel>=5&&count>=3:furnitureQuest(s,id).ready){
      first[id]=d+1
      if(['lamp','cushion','hourglass'].includes(id)){s.ownedFurniture.push(id);s.decorations.push(id);s.furnitureLevels[id]=1}
     }
    }
  }
 }
 sensitivity.push({n,period,gate,pattern:schedules[cadence],model:reserve?'경과일 적립':'V 구간',level:s.roomLevel,gold:money/100,cushion:first.cushion,bookshelf:first.bookshelf,workbench:first.workbench||null})
}
csv('furniture.csv',sensitivity)
console.table(sensitivity.filter(x=>x.n===3&&x.pattern==='매일 1회'))
// 작은 소행성 지정, 기초 재료를 사지 않는 첫 제작과 첫 도안까지의 귀환 횟수
const craft=[]
for(let seed=1;seed<=200;seed++){
 let x=seed*701,rng=()=>((x=x*16807%2147483647)/2147483647)
 let s=createState(T);journal(s);let bp=null
 for(let j=1;j<=100;j++){
  const at=T+day*j
  assert(depart(s,s.dusts[0],1,'leaf',rng,at,0));assert(collectTrip(s,s.starTrips.trip.end,rng))
  if(s.starTrips.blueprints[0]&&!bp)bp=j
  if(workshop(s,'craft',0)){craft.push({seed,blueprint:bp,returns:j,daily:j,weekly:1+7*(j-1),monthly:1+30*(j-1)});break}
 }
}
assert.equal(craft.length,200)
csv('craft.csv',craft)
console.log('제작',craft.filter(a=>a.returns===3).length,Math.max(...craft.map(a=>a.returns)),craft.filter(a=>a.blueprint===1).length)
writeFileSync('results.json',JSON.stringify({report,rows,gates,existing,rates,cost,blocks,sensitivity,craft},null,2))
