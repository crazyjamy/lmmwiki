// One continuous sample, advanced through the public first-story functions.
function starter116(){
 const t=Date.now()-2000
 const s=createState(t)
 const a=mix(s,{},t,()=>0)
 if(!a.ok||!finishMix(s,t+1500)||!mergeDust(s,1,2,t+1600).ok||!readStory(s,1,0).ok||
    !claimFurnitureQuest(s,'rug',t+1700).ok)throw Error('첫 이야기 예시 생성 실패')
 s.roomPositions.furniture.rug={x:62,y:62}
 s.roomPositions.dust[1]={x:47,y:62}
 return s
}

// Reuse the public favorite and distance test, including manual placement.
// The location affects only this visit. Nothing is written to roomPositions.
const venues116={
 rug:['orbit','고리 타기','행성 고리를 따라 한 바퀴'],
 cushion:['rest','낮잠 자기','포드에 기대어 새근새근'],
 bookshelf:['rest','같이 읽기','나란히 앉아 다음 장을 기다려요'],
 plant:['sway','새잎 보기','새잎을 따라 살랑살랑'],
 lamp:['hop','그림자 놀이','비콘 아래 그림자 두 개'],
 teacup:['rest','몸 녹이기','나란히 온기를 쬐어요'],
 basket:['hop','표본 찾기','번갈아 표본을 들여다봐요'],
 windchime:['sway','바람 타기','바람결에 나란히 흔들려요'],
 hourglass:['hop','박자 맞추기','똑딱, 한 박자씩 번갈아'],
 musicbox:['sway','함께 춤추기','두 친구가 리듬을 맞춰요']
}
function place116(field,actors,requested='',scene=lifeScene(state)){
 if(!field)return null
 for(const [index,a] of actors.entries()){
  const {near,profile}=scene.get(a.d.uid)||{}
  if(!near)continue
  const id=profile.favorite.id
  if(requested&&id!==requested||!venues116[id]||!state.decorations.includes(id)||propZone(state,id)!==currentZone(state))continue
  const node=field.querySelector('.decor[data-room-id="'+id+'"]')
  if(!node)continue
  const box=node.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2
  if(!box.width||!box.height||x<28||x>innerWidth-28||y<30||y>innerHeight-30)continue
  const [kind,title,line]=venues116[id]
  return {id,index,node,x,y,kind,title,line:actors.length===1?profile.favorite.name+' · '+title:line,bounds:field.getBoundingClientRect(),radius:Math.min(52,box.width*.4)}
 }
 return null
}
function invitation116(id){
 if(!venues116[id]||!userPrefs.visualEffects)return ''
 const field=$('.room-playfield'),scene=lifeScene(state)
 for(const p of pairs115(state)){
  const actors=[p.a,p.b].map(uid=>scene.get(uid))
  if(!actors.every(a=>a&&starZone(a.d)===currentZone(state)))continue
  const venue=place116(field,actors,id,scene)
  if(!venue)continue
  const host=actors[venue.index].d,guest=actors[1-venue.index].d
  return '<button type="button" class="invite116" data-invite116="'+id+'">'+esc(dustName(host))+' · '+esc(dustName(guest))+'　'+venue.title+'　›</button>'
 }
 for(const actor of scene.values()){
  if(starZone(actor.d)!==currentZone(state))continue
  const venue=place116(field,[actor],id,scene)
  if(venue)return '<button type="button" class="invite116" data-invite116="'+id+'">'+esc(dustName(actor.d))+'　'+venue.title+'　›</button>'
 }
 return ''
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-invite116]')
 if(!button)return
 const id=button.dataset.invite116
 requestAnimationFrame(()=>{if(!try115(id))schedule114()})
})
function move116(v,a,i,actors,t,gather,quiet){
 if(quiet)return [0,0,0]
 const sign=actors.length===1?1:actors[0].x<=actors[1].x?(i===0?-1:1):(i===0?1:-1)
 const u=Math.max(0,Math.min(1,(t-2.4)/3.5))
 const cycle=2*Math.PI*(.5-.5*Math.cos(Math.PI*u))
 let x=actors.length===1?0:sign*36,y=-24,tilt=0
 if(v.kind==='orbit'){
  const theta=cycle+(sign<0?Math.PI:0)
  const rx=Math.max(40,v.radius+3)
  x=rx*Math.cos(theta)
  y=.55*rx*Math.sin(theta)-x*.38
  tilt=Math.sin(theta)*18
 }else if(v.kind==='sway'){
  x+=Math.sin(cycle*2)*12
  y-=8*Math.abs(Math.sin(cycle*2))
  tilt=Math.sin(cycle*2)*22
 }else if(v.kind==='rest'){
  y-=Math.sin(cycle/2)*5
  tilt=-sign*14
 }else{
  y-=Math.max(0,Math.sin(2*cycle)*sign)*23
  tilt=sign*12*Math.cos(cycle)
 }
 const bounds=v.bounds
 const destX=Math.max(bounds.left+24,Math.min(bounds.right-24,v.x+x))
 const destY=Math.max(bounds.top+24,Math.min(bounds.bottom-24,v.y+y))
 const lead=i===v.index?0:.26
 const easing=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 const k=easing((t-.45-lead)/1.62)-easing((t-5.9)/1.5)
 return [(destX-a.x)*k,(destY-a.y)*k-12*Math.sin(Math.PI*k),tilt*gather]
}
