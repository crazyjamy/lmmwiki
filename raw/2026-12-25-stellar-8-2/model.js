function lab(P){
 const t=Date.UTC(2026,11,25,3),list=P.DUSTS,by=(s,id)=>s.dusts.find(d=>d.uid===id)
 function setup(lv,stored,pod){
  const s=P.createState(t)
  s.roomLevel=lv
  if(pod){s.ownedFurniture=['cushion'];s.decorations=['cushion'];s.furnitureLevels={cushion:3}}
  const ids=lv===1?[1,2]:[2,3],cap=P.roomCapacity(s)
  for(let i=2;i<=cap+Number(stored&&lv!==1);i++){
   s.dusts.push({uid:s.nextUid++,id:list[lv===1?0:i===2?1:i-2].id,nickname:'',xp:0,readStories:[],stored:false})
  }
  const [a,b]=ids.map(id=>by(s,id))
  b.stored=stored
  a.nickname=lv===1?'해솔':'밤이';b.nickname=lv===1?'노을':'달이'
  if(lv>1){
   a.xp=lv===5?4:8;b.xp=lv===5?6:4
   a.readStories=[0];b.readStories=[1]
   s.life.pairs=['1:2','2:3','3:4']
   s.life.memories=['3']
   P.initStarGifts(s)
   s.starGifts.individuals[3]={id:b.id,day:20812,firstAt:t-1000,favoriteAt:null}
  }
  s.selectedUid=a.uid
  for(const d of s.dusts)P.startClock(s,d,t)
  P.syncCollection(s)
  return {s,ids}
 }
 function combine(base,keep,now=t){
  const s=structuredClone(base.s),[a,b]=base.ids,other=keep===a?b:a
  const incoming=by(s,b).stored,swap=incoming&&P.homeCount(s)===P.roomCapacity(s)
  if(incoming&&!(swap?P.swapStoredDust(s,b,1,now):P.takeOutDust(s,b,now)).ok)throw Error('storage')
  if(P.firstSolaPair(s,a)&&keep!==a)throw Error('starter')
  const result=P.mergeDust(s,keep,other,now)
  if(!result.ok)throw Error(result.message)
  if(swap&&!P.takeOutDust(s,1,now).ok)throw Error('return')
  return {s,result,swap}
 }
 function refill(state,free=false,index=0){
  const s=structuredClone(state),d=by(s,s.roomLevel===1?1:2)||by(s,3)
  if(!P.mix(s,free?{}:list.find(x=>x.id===d.id),t,()=>(index+.5)/list.length).ok)throw Error('mix')
  return {s,baby:P.finishMix(s,t+1400).dust}
 }
 function income(state,days=0){
  const s=structuredClone(state),start=s.gold
  const collect=time=>{for(const d of s.dusts)if(!d.stored)P.collectGold(s,d.uid,time)}
  for(let i=0;i<(days||1);i++){
   if(i)collect(t+i*86400000)
   collect(t+i*86400000+300000)
  }
  return s.gold-start
 }
 return {t,setup,combine,refill,income,by}
}
if(typeof module!=='undefined')module.exports=lab
