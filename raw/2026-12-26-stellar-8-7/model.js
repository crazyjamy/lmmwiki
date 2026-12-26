function lab(P){
 const start=Date.parse('2026-12-26T21:00:00+09:00'),day=86400000,D=P.DUSTS
 const date=t=>new Date(t+32400000).toISOString().slice(0,10)
 function rand(seed){
  return ()=>{seed=(seed+0x6D2B79F5)|0;let x=Math.imul(seed^seed>>>15,1|seed);x^=x+Math.imul(x^x>>>7,61|x);return ((x^x>>>14)>>>0)/4294967296}
 }
 function setup(n){
  const s=P.createState(start)
  s.roomLevel=n===1?1:n===19?10:25
  for(let i=2;i<=P.roomCapacity(s)&&n>1;i++){
   s.dusts.push({uid:s.nextUid++,id:D[i<=n?i-1:1].id,nickname:i===2?'밤이':i>n?'달이':'',xp:n===50?10:i===2?8:4,readStories:n===50?[0,1,2,3,4]:[0],stored:false})
  }
  if(n===50)Object.assign(s.dusts[0],{xp:10,readStories:[0,1,2,3,4]})
  for(const d of s.dusts)P.startClock(s,d,start)
  P.syncCollection(s);P.journal(s)
  const fav=n===1?1:2;s.selectedUid=fav
  s.roomPositions.dust[fav]={x:68,y:22}
  if(n>1)s.life.pairs=['1:2']
  if(n===50)for(const d of s.dusts)if(!P.completeObservation(s,d.uid,P.readableRecords(s,d),start))throw Error('observation')
  return s
 }
 const name=d=>d.nickname||D.find(c=>c.id===d.id).name
 function run({n=19,seconds=30,skip=0,policy='free',seed=87,span=30}={}){
  const s=setup(n),fav=n===1?1:2,friend=s.dusts.find(d=>d.uid===fav),days=[],wallet=s.gold
  const stats={visits:0,born:0,blocked:0,claims:0,pets:0,send:0,returns:0,merged:0,passive:0,story:0,thanks:0,unclaimed:0}
  const people=new Set(),target=n===1?D[1]:n===19?D[19]:D[49]
  const stream=(i,k)=>rand(Math.imul(i+1,7919)^Math.imul(seed,1000003)^Math.imul(k,123457))
  function receive(t,notes){
   const q=s.starTrips.trip
   if(!q||q.end>t)return
   const d=s.dusts.find(x=>x.uid===q.uid),num=s.life.postcards.length
   if(!P.collectTrip(s,t,stream(stats.send,10)))throw Error('collect')
   const e=s.life.afterwords.find(x=>x.kind==="route"&&x.uid===d.uid&&x.at===t)
   if(e)notes.push(name(d)+" · "+P.afterwordScene(d,e).body)
   const card=s.life.postcards.length>num,dt=date(t)
   P.light(s,name(d),card,dt)
   const sky=P.creditReturn(s,name(d),dt,d.id)
   stats.returns++
   if(sky?.opened)stats.story++
   notes.push(name(d)+' 귀환'+(card?' · 새 엽서 〈'+s.life.postcards[0].title+'〉':'')+(sky?.opened?' · '+sky.story.name:''))
  }
  function gold(t){
   const c=P.collectGold(s,fav,t)
   if(c.ok)stats.passive+=c.amount
  }
  function birth(t,index,recipe,notes){
   if(n===50)return
   const before=s.collectionBook.discovered.length
   if(recipe){
    const q=P.bundleQuote(s,target,t)
    if(q&&!P.buyBundle(s,target,JSON.stringify(q),t)){notes.push('조합 비용 부족');return}
   }
   const m=P.mix(s,recipe?target:{},t,stream(stats.visits,index))
   if(!m.ok){stats.blocked++;notes.push(m.reason==='allComplete'?'전종 완료':'빈자리 없음');return}
   const b=P.finishMix(s,t+1400).dust
   stats.born++
   notes.push(name(b)+(s.collectionBook.discovered.length>before?' 첫 발견':' 새 친구')+(b.stored?' · 보관함':''))
  }
  for(let i=1;i<=span;i++){
   const t=start+(i-1)*day,end=t+seconds*1000,notes=[],visit=i===1||i>1+skip
   let available=0
   if(visit){
    stats.visits++
    receive(t,notes)
    gold(t+1000)
    const w=P.smallWish(s,friend,t+2000)
    if(w.ready&&!w.done&&policy!=='quiet'){
     const got=P.claimWish(s,fav,t+2000);if(!got.ok)throw Error('claim')
     stats.claims++;stats.thanks+=got.amount;notes.push('고마움 +'+got.amount)
    }else if(w.ready&&!w.done)stats.unclaimed++
    if(!P.pet(s,t+3000,fav).ok)throw Error('pet')
    stats.pets++
    if(policy==='merge'&&i===1&&(n===19||n===49)){
     const result=P.mergeDust(s,2,n+1,t+3500)
     if(!result.ok)throw Error('merge')
     stats.merged++;notes.push('밤이 Lv.6 · 달이와 합침')
     P.readStory(s,2,1)
    }
    if(policy!=='quiet'){
     birth(t+4500,0,i===1&&policy==='recipe',notes)
     const pool=s.dusts.filter(x=>!x.stored)
     const traveler=policy==='rotate'?pool[(stats.visits-1)%pool.length]:friend
     if(!P.depart(s,traveler,P.level(traveler.xp),D.find(c=>c.id===traveler.id).essence,stream(stats.visits,9),t+8000))throw Error('depart')
     people.add(traveler.uid);stats.send++
     if(policy==='five'&&seconds===300)for(let k=1;k<=4;k++)birth(t+30000*k,k,false,notes)
     receive(end-1000,notes)
     if(s.starTrips.trip)notes.push(name(traveler)+' · 다음 방문에 맞기')
    }else notes.push(name(friend)+'와 쉬었어요')
    gold(end)
   }else notes.push('접속을 쉰 날')
   const calc=structuredClone({dust:friend,trip:s.starTrips.trip})
   available=P.goldProduction({...s,starTrips:{...s.starTrips,trip:calc.trip}},calc.dust,end).amount
   days.push({...stats,routes:s.life.afterwords.filter(x=>x.kind==="route").length,day:i,date:date(t),visit,notes,found:s.collectionBook.discovered.length,newKinds:s.collectionBook.discovered.length-n,home:P.homeCount(s),stored:P.storedCount(s),level:P.level(friend.xp),gold:s.gold-wallet,sparkles:s.sparkles,letters:s.life.postcards.length,postcards:P.completedPostcards(s,date(t)).length,people:people.size,waiting:!!s.starTrips.trip,available,complete:Object.keys(s.finalObservations).length,read:friend.readStories.length})
  }
  return {days,s,friend}
 }
 return {start,setup,run}
}
if(typeof module!=='undefined')module.exports=lab
