function prepare114(){for(const z of state.dusts){if(typeof z.arrival114?.early==='boolean'&&typeof z.arrival114.steps==='string'&&/^[sjo]{0,3}$/.test(z.arrival114.steps))continue
 const kin=state.dusts.filter(x=>x.id===z.id&&x.arrival114).at(-1)
 z.arrival114={early:kin?!kin.arrival114.early:Math.random()<.5,steps:''}}}
function greeting114(d,isNew,mode){
 const friends=roomResidents(state).filter(x=>x.uid!==d.uid&&starZone(x)===currentZone(state)).sort((a,b)=>Number(b.id===d.id)-Number(a.id===d.id)||Number(b.uid===state.selectedUid)-Number(a.uid===state.selectedUid)).slice(0,2)
 const peer=friends.find(z=>z.id===d.id)
 const actor=(x,i)=>`<button type="button" aria-label="${esc(label114(x))} 인사" ${!i&&x.stored?'data-rest':''} class="visitor114 slot${i}" data-uid="${x.uid}" data-early="${x.arrival114?.early?'yes':'no'}"><div class="pose114">${dustPortrait(x)}</div><span>${esc(dustName(x))} #${x.uid}${!i&&x.stored?' · 보관함':''}</span></button>`
 return `<div class="star-greeting" id="arrival114"><div class="horizon114"><div class="halo114"></div>${friends.map((x,i)=>actor(x,i+1)).join('')}${actor(d,0)}${isNew&&state.fairyOwned?icon('fairy','discovery-guide'):''}</div><p>“${esc(isNew?firstGreeting(getDust(d.id)):getDust(d.id).quote)}”</p></div>
 <div class="badge114">${mode==='random'?'우연한 만남':'재료 조합'} · ${isNew?'새로운 종류 발견':'같은 종 '+copies(d.id).length+'마리'} · 도감 ${state.collectionBook.discovered.length}/50</div>
 <p class="echo114" role="status">${friends.length?(peer?'닮은 친구끼리 나란히 폴짝!':'먼저 온 친구를 톡 눌러 보세요.'):'빛 속에서 눈을 떴어요.'}</p>${offer117(d)}`
}
function animate114(d){
 welcomeMotion114(d)
 if($("#learn117"))$("#learn117").onclick=()=>learn117(d)
 const fast=$('#fast114')
 if(fast)fast.onclick=()=>{close();go('room')}
 const send=$('#send114')
 if(send)send.onclick=()=>answer114(d)
 for(const button of document.querySelectorAll('#arrival114 .visitor114')){
  button.onclick=()=>answer114(d,Number(button.dataset.uid))
 }
}
function quiet114(){return reduced.matches||!userPrefs.visualEffects}
function gesture114(node,seq,delay=0){
 if(!node||quiet114())return
 const poses={j:'translateY(-15px) scale(1.07)',s:'rotate(-18deg) translateX(-6px)',o:'rotate(180deg)'}
 for(const [i,c] of [...seq].entries())node.animate({transform:['none',poses[c],c==='o'?'rotate(360deg)':'none']},{duration:510,delay:delay+i*550,easing:'ease-in-out'})
}
function welcomeMotion114(d){
 const field=$('#arrival114 .horizon114')
 if(!field)return
 const visitors=[...field.querySelectorAll('.visitor114')]
 const cast=visitors.map(v=>state.dusts.find(x=>x.uid===Number(v.dataset.uid)))
 const peer=cast.find(x=>x!==d&&x.id===d.id)
 const child=field.querySelector('.slot0 .pose114')
 const distance=field.clientWidth*.28
 if(quiet114()){
  if(peer)$('.echo114').textContent='닮은 친구가 마주 보고 웃어요.'
  visitors.forEach(v=>v.querySelector('.pose114').classList.add('smile114'))
  return
 }
 field.querySelector('.halo114').animate([{opacity:0,scale:.1},{opacity:1,scale:1.2},{opacity:.45,scale:2}],{duration:1200})
 for(let i=0;i<18;i++){
  const a=i*Math.PI/9,r=(i%2?.62:.88)*distance
  const star=document.createElement('i');star.className='ray114';field.append(star)
  star.animate([{opacity:0,transform:'translate(0,0)'},{opacity:1,offset:.25},{opacity:0,transform:'translate('+r*Math.cos(a)+'px,'+r*Math.sin(a)+'px)'}],{duration:1100+i%3*120,delay:100}).finished.then(()=>star.remove())
 }
 child.animate([{scale:.2,opacity:.25},{scale:1.18,opacity:1,offset:.67},{scale:1,opacity:1}],{duration:700,easing:'ease-out'})
 visitors.forEach((v,i)=>{
  const x=cast[i]
  const pose=v.querySelector('.pose114')
  pose.expressionTimer=setTimeout(()=>{pose.classList.add('smile114');pose.expressionTimer=setTimeout(()=>pose.classList.remove('smile114'),980)},x===d?1990:x.arrival114.early?650:1100)
  if(x===d)return
  const side=v.classList.contains('slot1')?1:-1
  const early=x.arrival114.early
  const node=v.querySelector('.pose114')
  const lean='translate('+side*distance*(early?.44:.16)+'px,'+(early?-18:-6)+'px) rotate('+(side*14)+'deg)'
  node.animate(['none',lean,lean,'none'].map(transform=>({transform})),{duration:1550,delay:early?160:490,easing:'ease-in-out'})
  if(x===peer){
   for(const n of [child,node])gesture114(n,'jj',2140)
  }else{
   const seq=x.arrival114.steps.slice(-1)||(early?'j':'s')
   gesture114(node,seq,2140+i*150)
   if(!peer&&i===0)gesture114(child,seq,2900)
  }
 })
}
function teach114(star){
 const buddy=buddy115(star)
 return note115(star)+note117(star)+'<div class="duo114"><small></small>'+['살랑','폴짝','빙글'].map((t,i)=>'<button type="button" data-step114="'+('sjo'[i])+'">'+t+'</button>').join('')+'<button type="button" data-step114="">인사하기</button>'+(buddy?'<div class="answer114">'+dustPortrait(buddy)+' '+esc(label114(buddy))+'</div>':'')+'</div>'
}
function wire114(star){
 const group=$('.duo114');if(!group)return
 prepare114()
 const show=()=>group.querySelector('small').textContent=star.arrival114.steps?'우리의 인사 · '+[...star.arrival114.steps].map(c=>({j:'폴짝',s:'살랑',o:'빙글'}[c])).join(' · '):'우리만의 인사'
 show()
 group.onclick=e=>{
  const btn=e.target.closest('[data-step114]');if(!btn||committing||saveConflict)return
  const step=btn.dataset.step114
  if(step){star.arrival114.steps=(star.arrival114.steps+step).slice(-3);show();save()}
  const seq=step||star.arrival114.steps||'j'
  gesture114($('.star-profile-body .dust-art'),seq)
  if(!step){
   const other=buddy115(star)
   if(other){
    const reply=other.arrival114.steps||seq
    group.querySelector('small').textContent=label114(star)+' '+words114(seq)+' ↔ '+label114(other)+' '+words114(reply)
    gesture114(group.querySelector('.answer114 .dust-art'),reply,seq.length*550)
   }
  }
 }
}
function answer114(d,uid){
 const host=$('#arrival114')
 if(!host)return
 const actors=[...host.querySelectorAll('[data-uid]')].map(el=>state.dusts.find(z=>z.uid===Number(el.dataset.uid))).filter(Boolean)
 const buddy=actors.find(z=>z.uid!==d.uid&&z.uid===uid)||actors.find(z=>z.uid!==d.uid&&z.uid===state.selectedUid)||actors.find(z=>z.uid!==d.uid)
 const from=uid===d.uid||!buddy?d:buddy,to=from===d?buddy:d
 const seq=from.arrival114.steps||(from.arrival114.early?'j':'s'),reply=to?.arrival114.steps||seq
 const node=x=>host.querySelector('[data-uid="'+x.uid+'"] .pose114')
 for(const n of host.querySelectorAll('.pose114')){
  for(const a of n.getAnimations())a.cancel()
  n.classList.remove('smile114')
  clearTimeout(n.expressionTimer)
 }
 const act=(x,m,delay)=>{
  const n=node(x);gesture114(n,m,delay)
  n.expressionTimer=setTimeout(()=>{n.classList.add('smile114');n.expressionTimer=setTimeout(()=>n.classList.remove('smile114'),750)},quiet114()?0:delay)
 }
 act(from,seq,0)
 if(to){act(to,reply,seq.length*550);remember115(from,to,seq,reply)}
 $('.echo114').textContent=label114(from)+' '+words114(seq)+(to?' → '+label114(to)+' '+words114(reply):'')
}
function label114(d){return dustName(d)+' #'+d.uid}
function words114(seq){return [...seq].map(c=>({j:'폴짝',s:'살랑',o:'빙글'}[c])).join(' · ')}
function light114(){
 if(!userPrefs.visualEffects||page!=='room'||placementMode||state.pending||document.hidden||!$('#modal.hidden')||dustPopupUid!=null||roomDrag||committing)return
 const room=$('.room-playfield')
 if(!room)return
 const list=roomResidents(state).filter(x=>starZone(x)===currentZone(state)&&room.querySelector('[data-dust="'+x.uid+'"]')).slice(0,2)
 if(!list.length)return
 prepare114()
 const hosts=list.map(d=>room.querySelector('[data-dust="'+d.uid+'"]'))
 const bounds=room.getBoundingClientRect(),points=hosts.map(h=>h.getBoundingClientRect())
 const cx=points.reduce((s,b)=>s+b.left+b.width/2,0)/points.length-bounds.left
 const cy=points.reduce((s,b)=>s+b.top+b.height/2,0)/points.length-bounds.top
 const dot=document.createElement('i')
 dot.textContent='✦'
 dot.style.cssText='position:absolute;z-index:8;font-style:normal;color:#fff4c0;pointer-events:none;text-shadow:0 0 10px #ffce73;left:'+cx+'px;top:'+(cy-27)+'px'
 room.append(dot)
 const reduced114=quiet114(),dir=cx>bounds.width*.5?-1:1
 const started=performance.now(),nodes=hosts.map(h=>h.querySelector('.dust-lift'))
 function end(){dot.remove();for(const n of nodes)if(n){n.classList.remove('smile114');n.style.removeProperty('translate');n.style.removeProperty('rotate');n.style.removeProperty('filter')}}
 function frame(t){
  const phase=(t-started)/6400
  if(phase>=1||!room.isConnected||!$('#modal.hidden')||document.hidden||roomDrag||placementMode||dustPopupUid!=null||state.pending||hosts.some(x=>!x.isConnected)){end();return}
  const wave=Math.sin(Math.PI*phase)
  if(!reduced114)dot.style.transform='translate('+dir*wave*62+'px,'+(-wave*65)+'px)'
  nodes.forEach((n,i)=>{
   if(!n)return
   const early=list[i].arrival114.early
   const amount=Math.sin(Math.PI*Math.max(0,Math.min(1,(phase-(early?.06:.52))/(early?.48:.41))))**2
   if(!reduced114){n.style.translate=(dir*amount*(early?16:5))+'px '+(-amount*(early?21:11))+'px';n.style.rotate=dir*amount*13+'deg'}
   n.classList.toggle('smile114',amount>.35);n.style.filter=amount>.35?'drop-shadow(0 0 6px #ffeab1)':''
  })
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
let delay114
function schedule114(delay=4500){clearTimeout(delay114);delay114=setTimeout(()=>{if(!current115&&!$('#furnitureActions')&&!try115())light114();schedule114(42000)},delay)}
document.addEventListener('pointerdown',()=>schedule114(),{passive:true})
document.addEventListener('visibilitychange',()=>schedule114())
schedule114()
