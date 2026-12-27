// Visual visit only. The engine has already assigned a permanent seat or storage.
let finishVisit=null
function welcomeNewStar({dust},first){
 finishVisit?.()
 if(!mixDialogOpen && (page!=='room'||!$('#modal.hidden')||placementMode||roomDrag)){
  toast(dustName(dust)+(dust.stored?' · 보관함':' · 은하계'))
  return
 }
 go('room')
 const field=$('.room-playfield')
 if(!field)return
 const quiet=reduced.matches||!userPrefs.visualEffects
 const rect=field.getBoundingClientRect(),w=rect.width,h=rect.height
 const center=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2-rect.left,r.top+r.height/2-rect.top]}
 const actors=roomResidents(state).filter(d=>starZone(d)===currentZone(state)).map(d=>{
  const host=field.querySelector('.room-dust[data-dust="'+d.uid+'"]')
  return host?{d,host,point:center(host)}:null
 }).filter(Boolean)
 const child=actors.find(x=>x.d.uid===dust.uid)
 const y=h*.42,gap=Math.min(w*.135,60)
 const nearest=x=>Math.hypot(x.point[0]-w/2,x.point[1]-y)
 const mate=actors.filter(x=>x!==child).sort((a,b)=>nearest(a)-nearest(b))[0]
 const sign=mate&&mate.point[0]>w/2?1:-1
 const end=child?.point||center($('nav [data-page="storage"]')||$('[data-page="storage"]')||field)
 const layer=document.createElement('section')
 layer.className='sky-visit'
 layer.setAttribute('aria-label','새 친구와 첫 만남')
 layer.classList.toggle('quiet',quiet)
 const detail=first?'첫 발견':copies(dust.id).length>1?'같은 종 '+copies(dust.id).length+'마리':'다시 만난 별'
 const goal=nextGoal(state),story=goal.id==='story'
 const names=d=>'#'+d.uid+' '+dustName(d)
 const label=dust.stored?'인사 후 보관함으로 · 골드 생산 멈춤':''
 const quote=first?firstGreeting(getDust(dust.id)):getDust(dust.id).quote
 layer.style.setProperty('--meeting',y+'px')
 layer.innerHTML=`<div class="visit-light"></div>
  <div class="visit-words" role="status"><small>${detail}　·　도감 ${state.collectionBook.discovered.length}/50</small>
  <strong>${first?'안녕, ':'반가워, '}${esc(dustName(dust))}!</strong>
  <span data-star-speech>“${esc(quote)}”</span></div>
  <div class="visit-next">${label?'<small>'+label+'</small>':''}
  ${story||dust.stored?'<button type="button" id="visitNext">'+(story?'첫 이야기 준비하기':'보관함에서 만나기')+'　›</button>':''}</div>`
 field.append(layer)
 const controller=new AbortController(),signal=controller.signal
 const from=[w/2,h*.30],to=[w/2-(mate?sign*gap:0),y]
 const near=[w/2+sign*gap,y]
 function trail(a,b,bend,delay,duration){
  if(quiet)return
  for(let i=1;i<13;i++){
   const t=i/13
   const particle=document.createElement('i')
   particle.className='visit-dust'
   particle.textContent=i%3?'·':'✦'
   const x=a[0]+(b[0]-a[0])*t+bend*Math.sin(t*Math.PI)+Math.cos(i*8)*6
   const y=a[1]+(b[1]-a[1])*t-14*Math.sin(t*Math.PI)+Math.sin(i*4)*5
   particle.style.cssText='left:'+x+'px;top:'+y+'px'
   layer.prepend(particle)
   particle.animate([{opacity:0,scale:.25},{opacity:1,scale:1,offset:.3},{opacity:0,scale:.2,translate:'0 -8px'}],{delay:delay+t*duration,duration:810,fill:'both'})
  }
 }
 const cast=[]
 function actor(d,host,point,target,guest){
  const el=document.createElement('button')
  el.type='button'
  el.className='visit-actor'+(guest?' guest':' newborn')
  el.setAttribute('aria-label',names(d)+' 인사')
  el.innerHTML='<span class="visit-face">'+dustPortrait(d,journeyComplete(d))+'</span><span class="visit-name">'+esc(names(d))+'</span>'
  layer.append(el)
  if(host)host.classList.add('visiting')
  el.style.left=target[0]+'px';el.style.top=target[1]+'px'
  const face=el.querySelector('.visit-face')
  const start=guest?point:from
  const dx=start[0]-target[0],dy=start[1]-target[1]
  if(!quiet)el.animate([
   {transform:'translate('+dx+'px,'+dy+'px) scale('+(guest?.43:.08)+')',opacity:guest?1:0},
   {transform:'translate('+(dx*.46+(guest?sign*24:0))+'px,'+(dy*.38-10)+'px) scale('+(guest?.8:1.12)+')',opacity:1,offset:.57},
   {transform:'none',opacity:1}
  ],{delay:guest?460:0,duration:guest?1280:850,easing:'ease-in-out',fill:'backwards'})
  cast.push({el,face,d,host,point,guest,target})
  el.onclick=()=>greet(d)
 }
 actor(dust,child?.host,end,to,false)
 if(mate){actor(mate.d,mate.host,mate.point,near,true);trail(mate.point,near,sign*24,490,1180)}
 const words=layer.querySelector('.visit-words')
 const next=layer.querySelector('#visitNext')
 if(next)next.onclick=()=>{
  stop()
  if(story)return goal.action==='story'?followGoal():prepareFirstStory(dust.uid)
  go('storage')
 }
 let leaveTimer,removeTimer,helloTimer,cleanTimer
 function stop(){
  controller.abort()
  for(const id of [leaveTimer,removeTimer,helloTimer,cleanTimer])clearTimeout(id)
  for(const a of cast)a.host?.classList.remove('visiting')
  layer.remove()
  observer.disconnect()
  finishVisit=null
 }
 const observer=new MutationObserver(()=>{if(!layer.isConnected||!$('#modal.hidden')&&$('#modal').dataset.motionPhase!=='exit')stop()})
 observer.observe($('#main'),{childList:true})
 observer.observe($('#modal'),{attributes:true,attributeFilter:['class']})
 finishVisit=stop
 for(const ev of ['resize','pagehide'])window.addEventListener(ev,stop,{signal})
 document.addEventListener('visibilitychange',stop,{signal})
 document.addEventListener('pointerdown',e=>{if(!layer.contains(e.target))stop()},{capture:true,signal})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()},{signal})
 function leave(){
  layer.classList.add('departing')
  if(dust.stored)trail(to,end,0,0,950)
  for(const a of cast){
   a.el.disabled=true
   const dx=a.point[0]-a.target[0],dy=a.point[1]-a.target[1]
   if(!quiet)a.el.animate([{transform:'none',opacity:1},{transform:'translate('+dx*.53+'px,'+(dy*.4-22)+'px) scale(.8)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(.4)',opacity:a.host?1:0}],{duration:1100,easing:'ease-in-out',fill:'forwards'})
  }
  removeTimer=setTimeout(()=>{
   for(const a of cast){a.host?.classList.remove('visiting');a.el.remove()}
   layer.classList.add('settled')
   if(dust.stored)layer.querySelector('.visit-next small').textContent=names(dust)+' · 보관함에서 쉬는 중'
   cleanTimer=setTimeout(stop,next?7500:1700)
  },quiet?0:1100)
 }
 function greet(leader){
  clearTimeout(helloTimer);clearTimeout(leaveTimer)
  const move=welcomeMove(leader)
  const action={spin:'빙글',hop:'폴짝',sway:'살랑'}[move]
  words.querySelector('span').textContent=mate?(mate.d.id===dust.id?'닮은 두 친구가 나란히 '+action+'!':dustName(leader)+' '+action+'!  '+dustName(leader===dust?mate.d:dust)+'도 '+action+'!'):'“'+quote+'”'
  for(const a of cast){
   a.el.classList.add('greeting-smile')
   a.face.getAnimations().forEach(animation=>animation.cancel())
   if(quiet)continue
   const dir=a.guest?-sign:sign
   const lean='translate('+dir*9+'px, 4px) rotate('+dir*14+'deg)'
   const pose={hop:'translateY(-22px)',spin:'rotate('+dir*180+'deg)',sway:'translateX('+dir*12+'px) rotate('+dir*24+'deg)'}[move]
   a.face.animate(['none',lean,'none',pose,move==='spin'?'rotate('+dir*360+'deg)':'none'].map(transform=>({transform})),{delay:a.d===leader?0:750,duration:1080,easing:'ease-in-out'})
  }
  leaveTimer=setTimeout(leave,3200)
 }
 helloTimer=setTimeout(()=>greet(mate?.d||dust),quiet?1300:1910)
}
