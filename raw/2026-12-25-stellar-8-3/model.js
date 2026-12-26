function lab(P){
 const by=(s,id)=>s.dusts.find(d=>d.uid===id)||s.departedStars[id]?.star
 const entries=(s,d)=>P.readableRecords(s,d)
 const observe=(s,d,t)=>P.completeObservation(s,d.uid,entries(s,d),t)
 const depart=(s,d,t)=>P.completeCompanionFarewell(s,d.uid,entries(s,d),t)
 function setup(mode,t=Date.now()){
  const s=P.createState(t),many=mode==='book'||mode==='last'
  s.roomLevel=many?25:mode==='pair'?2:1
  const add=(id,xp,nickname='',stored=false)=>{
   const d={id,uid:s.nextUid++,xp,nickname,stored,readStories:Array.from({length:xp/2},(_,i)=>i)}
   P.startClock(s,d,t);s.dusts.push(d);return d
  }
  const a=add('soot',10,'밤이')
  if(many){
   Object.assign(s.dusts[0],{xp:10,readStories:[0,1,2,3,4]})
   P.DUSTS.slice(2).forEach(c=>add(c.id,10))
  }else if(mode==='solo')s.dusts.shift()
  else{
   add('soot',8,'달이',mode==='full')
   s.life.pairs=['1:2','2:3']
   s.life.memories=['2']
  }
  P.syncCollection(s)
  s.selectedUid=a.uid
  if(mode==='last')for(const d of s.dusts)if(d.uid!==2&&!observe(s,d,t))throw Error('setup')
  if(mode==='pair')a.readStories.pop()
  if(mode==='full'){
   observe(s,a,t);depart(s,a,t);P.takeOutDust(s,3,t)
  }
  return s
 }
 return {setup,by,entries,observe,depart}
}
if(typeof module!=='undefined')module.exports=lab
