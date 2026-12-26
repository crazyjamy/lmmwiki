function lab(P){
 const day='2026-12-25',lookup=id=>P.editions.find(e=>e.id===id)
 const star=(r,uid)=>r.s.dusts.find(x=>x.uid===uid)||r.s.departedStars[uid]?.star
 const where=(r,uid)=>r.s.departedStars[uid]?'별자리':!star(r,uid)?'합친 뒤':star(r,uid).stored?'보관함':'하늘'
 const progress=(r,id)=>P.status(r.s,lookup(id),day)
 function gain(r){
  const story=lookup('Ori'),q=P.seoulNeeds(r.s,story,day)
  if(!q.remaining)return false
  const {hour,name}=P.seoulSkyOptions(day).find(x=>x.name===story.name)
  return !!P.creditSeoulReturn(r.s,{skyTarget:'Ori',seoulObservation:{name,hour,day,id:'read-'+q.points}},'솔라',day,'crumb')
 }
 function open(r,id,n){
  const e=lookup(id)
  if(!e||!Number.isInteger(n)||n<0||n>=progress(r,id).opened)return false
  P.markChapterRead(r.s,e,n,day)
  if(n===4)delete r.s.monthlySky.entries[id].finalPending
  r.id=id;r.n=n
  return true
 }
 function share(r){
  const d=star(r,r.uid)
  if(where(r,r.uid)!=='하늘'||!r.s.monthlySky.entries[r.id]?.read?.includes(r.n))return false
  r.mem=r.mem.filter(m=>m.uid!==r.uid)
   r.mem.unshift({uid:r.uid,id:r.id,n:r.n,name:d.nickname,type:d.id})
  return true
 }
 function fresh(mode){
  const s=P.createState(),r={s,mode,uid:3,mem:[],id:'Ori',n:0}
  s.roomLevel=25;s.dusts[0].nickname='솔라'
  for(let i=2;i<=(mode==='library'?50:3);i++){
   const c=P.DUSTS[i===2?1:i-2],mature=mode==='farewell'&&i===3
   const d={uid:s.nextUid++,id:c.id,stored:false,nickname:i===2?'밤이':i===3?'달이':c.name,xp:mature?10:4,readStories:mature?[0,1,2,3,4]:[]}
   P.startClock(s,d);s.dusts.push(d)
  }
  P.syncCollection(s)
  if(mode==='farewell')P.completeObservation(s,3,P.readableRecords(s,star(r,3)))
  if(mode==='library'){
   for(const e of P.editions)for(let i=0;i<5;i++)P.creditReturn(s,'솔라',day,'crumb',e.id)
  }else for(let n=0;n<4;n++)if(!gain(r))throw Error('receipt')
  open(r,'Ori',0)
  return r
 }
 function change(r,action){
  const d=star(r,3)
  if(action==='store')return P.storeDust(r.s,3).ok
  if(action==='take')return P.takeOutDust(r.s,3).ok
  if(action==='merge')return P.mergeDust(r.s,2,3).ok
  if(action==='depart')return !!P.completeCompanionFarewell(r.s,3,P.readableRecords(r.s,d))
  if(action==='invite')return P.inviteStar(r.s,3).ok
  return false
 }
 return {star,where,day,lookup,progress,fresh,open,share,gain,change}
}
if(typeof module!=='undefined')module.exports=lab
