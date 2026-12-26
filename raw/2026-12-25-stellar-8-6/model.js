function lab(P){
 const t=Date.parse('2026-12-25T23:59:40+09:00'),day=n=>new Date(n+32400000).toISOString().slice(0,10)
 const by=(r,uid)=>r.s.dusts.find(d=>d.uid===uid)
 function send(r,uid,kind='random'){
  const {s,now}=r,d=by(r,uid)
  if(!d||d.stored||s.starTrips.trip||s.adventures.some(q=>q.uid===uid))return false
  if(kind==='seoul')return P.departSeoul(s,d,5,P.DUSTS.find(x=>x.id===d.id).essence,'Ori',day(now),23,()=>0,now)
  const seq=[0,0,kind==='letter'?.01:.99,.5]
  return P.depart(s,d,5,P.DUSTS.find(x=>x.id===d.id).essence,()=>seq.shift()??.9,now,kind==='chosen'?0:null)
 }
 function collect(r,uid){
  const {s,now}=r,d=by(r,uid),trip=s.starTrips.trip?.uid===uid?s.starTrips.trip:null
  const before=s.life.postcards.length,history=s.life.afterwords.length
  const paid=trip?P.collectTrip(s,now,()=>.9):P.claimAdventure(s,uid,now).ok
  if(!paid)return false
  const card=s.life.postcards.length>before?s.life.postcards[0]:null
  if(card)r.authors[card.id]={uid,name:d.nickname}
  let sky=paid.seoulObservation?.credited
  if(trip&&!trip.chosen){
   P.light(s,d.nickname,!!card,day(now));sky=P.creditReturn(s,d.nickname,day(now),d.id)
  }
  P.clearFinishedGoal(s,day(now))
  const entry=s.life.afterwords.length>history&&s.life.afterwords.find(x=>x.uid===uid&&x.kind==='route')
  const h=P.expeditionHistory(s)[0]
  const item={...h,uid,card:card?.id,echo:entry?P.afterwordScene(d,entry):null,sky:sky?.opened?sky.story.name:null}
  r.log=[item,...r.log].slice(0,30);r.now+=1
  return item
 }
 function fresh(mode='pair'){
  const s=P.createState(t-900000),r={s,mode,now:t-600000,log:[],authors:{}}
  s.roomLevel=75
  for(let i=1;i<=3;i++){
   const d=i===1?s.dusts[0]:{uid:s.nextUid++,id:'soot',stored:false}
   Object.assign(d,{xp:8,nickname:['솔라','밤이','달이'][i-1],readStories:[0]})
   if(i>1)s.dusts.push(d)
   P.startClock(s,d,r.now)
  }
  P.syncCollection(s);P.journal(s)
  P.keepPostcard(s,by(r,1),'window',r.now)
  if(mode==='pair'){
   send(r,2,'letter');r.now=s.starTrips.trip.end
   if(!collect(r,2)?.card)throw Error('seed')
  }
  r.now=t-240000
  if(mode==='mixed'&&!P.startAdventure(s,2,'window',r.now).ok)throw Error('legacy')
  if(mode==='seoul'){
   const opt=P.seoulSkyOptions(day(t)).find(x=>x.name===P.editions.find(e=>e.id==='Ori').name)
   for(let i=0;i<4;i++)P.creditSeoulReturn(s,{skyTarget:'Ori',seoulObservation:{day:day(t),hour:opt.hour,name:opt.name,id:'past'+i}},'솔라',day(t),'crumb')
  }
  if(!send(r,3,mode==='pair'?'random':mode==='seoul'?'seoul':'letter'))throw Error('trip')
  r.now=t;return r
 }
 return {t,day,by,send,collect,fresh}
}
if(typeof module!=='undefined')module.exports=lab
