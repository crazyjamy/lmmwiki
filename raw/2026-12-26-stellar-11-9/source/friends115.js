// A greeting belongs to the two individuals who exchanged it. A completed
// farewell can be reversed for the very same UID. Merging cannot.
function pairs115(s){
 const byUid=new Map(s.dusts.map(d=>[d.uid,d]))
 const owns=(uid,id)=>{
  const d=byUid.get(uid)||s.departedStars?.[uid]?.star
  return Number.isSafeInteger(uid)&&d?.uid===uid&&d.id===id
 }
 return (Array.isArray(s.meet115)?s.meet115:[]).filter(p=>p&&p.a!==p.b&&
  owns(p.a,p.aId)&&owns(p.b,p.bId)&&/^[sjo]$/.test(p.move)&&/^[sjo]$/.test(p.reply))
}
function remember115(a,b,seq,reply){
 if(!a||!b||a===b||saveBlocked||saveConflict)return
 const pair={a:a.uid,aId:a.id,b:b.uid,bId:b.id,move:seq.slice(-1),reply:reply.slice(-1)}
 const others=pairs115(state).filter(p=>!(p.a===a.uid&&p.b===b.uid||p.b===a.uid&&p.a===b.uid))
 state.meet115=[pair,...others]
 save()
}
function kin115(star){
 return pairs115(state).filter(p=>p.a===star.uid||p.b===star.uid).map(p=>p.a===star.uid?p.b:p.a)
}
function buddy115(star){
 const circle=roomResidents(state).filter(z=>z.uid!==star.uid&&starZone(z)===currentZone(state))
 const ids=kin115(star)
 return ids.map(id=>circle.find(z=>z.uid===id)).find(Boolean)||circle[0]
}
function note115(star){
 const id=kin115(star)[0]
 const friend=state.dusts.find(z=>z.uid===id)||state.departedStars?.[id]?.star
 if(!friend)return ''
 return '<p class="note115">처음 만난 날 인사를 나눈 친구　'+esc(label114(friend))+'</p>'
}
let current115=null,previous115='',next115=0
function ready115(){
 return page==='room'&&!placementMode&&!roomDrag&&!state.pending&&dustPopupUid==null&&
  !document.hidden&&$('#modal.hidden')&&!committing&&!saveConflict&&userPrefs.visualEffects
}
function try115(requested='',student=null){
 if(current115||(!student&&!requested&&(performance.now()<next115||$('#furnitureActions')))||!ready115())return false
 const field=$('.room-playfield')
 if(!field)return false
 const eligible=roomResidents(state).filter(d=>starZone(d)===currentZone(state)&&!isAway(state,d.uid))
 const nodes=new Map()
 for(const d of eligible){
  const host=field.querySelector('.room-dust[data-dust="'+d.uid+'"]')
  if(!host||host.matches('.moving-item,.rubbing,.happy,[data-touch-phase]'))continue
  const rect=host.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2
  if(!rect.width||!rect.height||x<20||y<20||x>innerWidth-20||y>innerHeight-20)continue
  nodes.set(d.uid,{host,x,y,d})
 }
 const scene=lifeScene(state)
 const venueFor=p=>place116(field,[nodes.get(p.a),nodes.get(p.b)],requested,scene)
 const available=pairs115(state).filter(p=>(!student||p.b===student)&&nodes.has(p.a)&&nodes.has(p.b)&&(!requested||venueFor(p)))
 if(!available.length){
  if(!student&&!requested&&alone118(field,nodes,scene))return true
  if(requested)for(const actor of nodes.values()){
   const place=place116(field,[actor],requested,scene)
   if(place){
    together115(field,[actor],{move:actor.d.arrival114?.steps?.slice(-1)||'s'},false,'solo-'+actor.d.uid,place)
    return true
   }
  }
  return false
 }
 const key=p=>[p.a,p.b].sort((a,b)=>a-b).join('-')
 const last=available.findIndex(p=>key(p)===previous115)
 const p=requested?available[0]:available[(last+1)%available.length]
 const actors=[nodes.get(p.a),nodes.get(p.b)]
 const profiles=actors.map(a=>personality(a.d.id))
 const nap=profiles[0].favorite.id===profiles[1].favorite.id||profiles.some(x=>x.mood.name==='느긋한 꿈꾸미')
 together115(field,actors,p,nap,key(p),venueFor(p),student)
 return true
}
function together115(field,actors,p,nap,key,venue,student){
 const lesson=actors.at(-1).d.lesson117
 const learned=lesson&&(actors.length===1||lesson.uid===p.a&&lesson.id===p.aId)
 const lead=learned?(student||actors.length===1?0:1):null
 const [a,b=a]=actors,dx=b.x-a.x,dy=b.y-a.y,dist=Math.max(1,Math.hypot(dx,dy))
 const quiet=quiet114(),space=field.getBoundingClientRect()
 // Move just for the scene. Leave all saved positions and the gold slots alone.
 const travel=quiet?0:Math.min(56,Math.max(0,(dist-72)/2))
 const group=document.createElement('div')
 group.className='reunion115'
 group.dataset.duet=key
 if(learned)group.dataset.lead=actors[lead].d.uid
 group.dataset.kind=venue?.kind||(nap?'nap':'play')
 let halo
 if(venue){
  nap=venue.kind==='rest'&&venue.id!=='bookshelf'
  group.dataset.place=venue.id
  venue.node.dataset.visit116=''
  halo=document.createElement('div')
  halo.className='venue116'
  if(venue.kind==='orbit')halo.dataset.orbit=''
  const radius=Math.max(40,venue.radius+3)
  halo.style.cssText='left:'+(venue.x-space.left)+'px;top:'+(venue.y-space.top)+'px;width:'+radius*2+'px;height:'+radius*1.1+'px'
  field.append(halo)
 }
 const point=document.createElement('i')
 point.textContent='✦'
 const caption=document.createElement('span')
 caption.textContent=actors.map(v=>label114(v.d)).join(' · ')
 group.append(point,caption)
 field.append(group)
 const mx=(venue?venue.x:(a.x+b.x)/2)-space.left
 caption.style.left=Math.max(0,Math.min(space.width-caption.offsetWidth,mx-caption.offsetWidth/2))+'px'
 caption.style.top=Math.max(6,(venue?venue.y-96:Math.min(a.y,b.y)-77)-space.top)+'px'
 const shadows=nap||quiet||venue?[]:actors.map(()=>{
  const node=document.createElement('b');group.append(node);return node
 })
 const start=performance.now()
 const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
 const beat=(t,offset,length)=>Math.sin(Math.PI*Math.max(0,Math.min(1,(t-offset)/length)))
 const back=previous115===key
 let frame
 function end(done=false){
  cancelAnimationFrame(frame)
  group.remove()
  if(venue){halo.remove();venue.node.removeAttribute('data-visit116')}
  for(const {host} of actors){
   host.removeAttribute('data-pair115')
   for(const prop of ['--dx115','--dy115','--tilt115'])host.style.removeProperty(prop)
  }
  if(done&&actors.length===2){previous115=key;next115=performance.now()+60000}
  current115=null
 }
 function paint(now){
  const t=(now-start)/1000
  if(!ready115()||venue&&(!venue.node.isConnected||!state.decorations.includes(venue.id)||propZone(state,venue.id)!==currentZone(state))||actors.some(a=>!a.host.isConnected||a.d.stored||starZone(a.d)!==currentZone(state)||isAway(state,a.d.uid))){end();return}
  if(t>=7.4){end(true);return}
  const turn=lead??(back&&actors.length>1?1:0)
  const phase=t<2.4?'hello':t<6?'together':'home'
  const gather=smooth((t-.5)/1.9)-smooth((t-5.9)/1.5)
  if(halo)halo.style.opacity=quiet?'1':String(gather)
  const path=quiet ? .5 : smooth((t-.3)/1.6)
  const u=turn?1-path:path
  const arc=quiet?0:Math.sin(path*Math.PI)*Math.min(55,dist*.36)
  const x=a.x+dx*u-space.left,y=a.y+dy*u-space.top-18-arc
  point.style.transform='translate('+x+'px,'+y+'px)'
  point.style.opacity=quiet||actors.length===1?'0':Math.min(1,t*4,Math.max(0,(2.4-t)*3))
  caption.style.opacity=quiet?'1':String(smooth(t/.5)-smooth((t-6)/1.1))
  if(learned&&phase==='hello'){
   const index=actors.length===1||t<1.24?turn:1-turn
   const line='#'+actors[index].d.uid+(actors.length===1?' 혼자서 ':index===turn?' 먼저 ':' 따라 ')+words114(lesson.move)
   if(caption.textContent!==line){caption.textContent=line;caption.style.left=Math.max(0,Math.min(space.width-caption.offsetWidth,mx-caption.offsetWidth/2))+'px'}
  }else if(phase==='together'){
   const line=venue?(quiet?personality(actors[venue.index].d.id).favorite.name+' 곁에서':venue.line):nap?'함께 낮잠을 자요':quiet?'그림자 놀이 중이에요':'그림자를 따라 폴짝!'
   if(caption.textContent!==line){caption.textContent=line;caption.style.left=Math.max(0,Math.min(space.width-caption.offsetWidth,mx-caption.offsetWidth/2))+'px'}
  }
  const centers=shadows.length?actors.map(a=>a.host.getBoundingClientRect()):[]
  actors.forEach(({host},i)=>{
   const sign=i?-1:1
   const bounce=beat(t,i===turn ? .1 : 1.45,.85)
   const move=learned?lesson.move:i?p.reply:p.move
   const hop=nap?0:beat(t,2.55+i*.65,.68)+beat(t,4.14+i*.65,.68)
   const breath=nap?beat(t,2.4,3.6):0
   const lift=hop*17+breath*4+bounce*(move==='j'?15:3)
   if(shadows[i]){
    const shadow=shadows[i],spot=centers[i]
    shadow.style.left=spot.left+spot.width/2-space.left+'px'
    shadow.style.top=spot.top+spot.height/2-space.top+23+hop*17+'px'
    shadow.style.transform='translate(-50%,-50%) scale('+(1-hop*.43)+')'
    shadow.style.opacity=.75*gather
   }
   const pose=learned&&move==='o'?360*smooth((t-(i===turn?.1:1.45))/.85):bounce*(move==='o'?360:move==='s'?20:6)
   const angle=pose+sign*(hop*12+breath*10)
   host.dataset.pair115=phase==='together'&&nap?'sleep':'smile'
   if(venue&&!quiet){
    const [x,y,tilt]=move116(venue,actors[i],i,actors,t,gather,quiet)
    host.style.setProperty('--dx115',x+'px')
    host.style.setProperty('--dy115',y-bounce*(learned&&move==="j"?18:5)+'px')
    host.style.setProperty('--tilt115',tilt+(learned?pose:angle*(1-gather))+'deg')
   }else if(!quiet){
    host.style.setProperty('--dx115',sign*travel*dx/dist*gather+'px')
    host.style.setProperty('--dy115',(sign*travel*dy/dist*gather-lift)+'px')
    host.style.setProperty('--tilt115',angle+'deg')
   }
  })
  frame=requestAnimationFrame(paint)
 }
 current115=end
 frame=requestAnimationFrame(paint)
}
document.addEventListener('pointerdown',()=>current115?.(),true)
document.addEventListener('visibilitychange',()=>current115?.())
window.addEventListener('resize',()=>current115?.())
