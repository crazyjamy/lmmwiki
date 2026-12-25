function lab(P){
 const day='2026-12-25',date=t=>new Date(t+32400000).toISOString().slice(0,10),by=(s,i)=>s.dusts.find(x=>x.uid===i)
 const sky=P.editions.find(x=>x.id==='Vul'),target=P.DUSTS[19]
 const wish=r=>P.smallWish(r.s,by(r.s,3),r.now),item=r=>P.furnitureQuest(r.s,'blanket')
 function goals(r){
  const base=P.nextGoal(r.s,r.now)
  if(P.firstJourney(r.s,base,r.now))return [base]
  const rows=P.growthGoals(r.s,base,x=>x,x=>x,r.now)
  return rows.length?rows:[base]
 }
 function fresh(late=false,auto=false){
  const now=Date.parse(day+(late?'T23:59:40':'T21:00:00')+'+09:00'),s=P.createState(now-300000)
  s.roomLevel=25;s.adventureCount=5
  for(let i=1;i<=4;i++){
   const d=i===1?s.dusts[0]:{uid:s.nextUid++,stored:false}
   Object.assign(d,{nickname:['솔라','밤이','달이','로제타'][i-1],xp:8,id:P.DUSTS[[0,1,1,2][i-1]].id,readStories:[0]})
   if(i>1)s.dusts.push(d)
   P.startClock(s,d,now-300000)
  }
  s.roomPositions.dust={1:{x:25,y:58},2:{x:36,y:58},3:{x:68,y:22},4:{x:74,y:73}}
  P.syncCollection(s)
  for(const f of P.FURNITURE)if(P.furnitureQuest(s,f.id).ready)s.ownedFurniture.push(f.id)
  P.setCollectionTarget(s,target.id)
  const opt=P.seoulSkyOptions(day).find(x=>x.name===sky.name)
  for(let i=0;i<4;i++)P.creditSeoulReturn(s,{skyTarget:sky.id,seoulObservation:{name:opt.name,hour:opt.hour,day,id:'fox-'+i}},'솔라',day,'crumb')
  const candidate=P.firstSkyCandidate(P.skyPlan(s,day),true)
  if(candidate?.id!==sky.id)throw Error('candidate '+candidate?.name)
  s.firstSkyGoal=candidate.id
  if(!P.departSeoul(s,by(s,4),5,P.DUSTS[2].essence,sky.id,day,opt.hour,()=>0,now-240000))throw Error('trip')
  return {s,now,late,auto,focus:'clue',start:now}
 }
 function collect(r){
  const result=P.collectTrip(r.s,r.now,()=>.1)
  if(result)P.clearFinishedGoal(r.s,date(r.now))
  return !!result
 }
 function action(r,id){
  const s=r.s,t=r.now
  if(id.startsWith('thanks-'))return P.claimWish(s,+id.split('-')[1],t).ok
  switch(id){
   case 'trip':return collect(r)
   case 'gift':return P.claimWish(s,3,t).ok
   case 'item':return P.claimFurnitureQuest(s,'blanket',t).ok
   case 'out':return P.startAdventure(s,1,'bookshelf',t).ok
   case 'home':return P.claimAdventure(s,1,t).ok
   case 'buy':{const q=P.bundleQuote(s,target,t);return !!q&&P.buyBundle(s,target,JSON.stringify(q),t)}
   case 'mix':return P.mix(s,target,t).ok
   case 'birth':return !!P.finishMix(s,t)
   case 'move':s.roomPositions.dust[3]={x:79,y:79};return true
   case 'window':s.roomPositions.dust[3]={x:68,y:22};return true
   default:return false
  }
 }
 return {by,wish,goals,fresh,action,date,item,sky,target}
}
if(typeof module!=='undefined')module.exports=lab
