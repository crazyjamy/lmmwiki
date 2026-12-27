function greeting114(d,isNew,mode,preparing){
 const friends=roomResidents(state).filter(x=>x.uid!==d.uid&&starZone(x)===currentZone(state)).sort((a,b)=>Number(b.id===d.id)-Number(a.id===d.id)||Number(b.uid===state.selectedUid)-Number(a.uid===state.selectedUid)).slice(0,2)
 const actor=(x,i)=>`<button type="button" aria-label="${esc(label114(x))} 인사" ${!i&&x.stored?'data-rest':''} class="visitor114 slot${i}" data-uid="${x.uid}" ><div class="pose114">${dustPortrait(x)}</div><span>#${x.uid} ${esc(dustName(x))}${!i&&x.stored?' · 보관함':''}</span></button>`
 return `<div class="star-greeting" id="arrival114"><div class="horizon114"><div class="halo114"></div>${friends.map((x,i)=>actor(x,i+1)).join('')}${actor(d,0)}${isNew&&state.fairyOwned?icon('fairy','discovery-guide'):''}</div><p>“${esc(isNew?firstGreeting(getDust(d.id)):getDust(d.id).quote)}”</p></div>
 <div class="badge114">${mode==='random'?'우연한 만남':'재료 조합'} · ${isNew?'첫 발견':copies(d.id).length>1?'같은 종 '+copies(d.id).length+'마리':'다시 만난 별'} · 도감 ${state.collectionBook.discovered.length}/50</div>
 <p class="echo114" role="status">${friends.length?'먼저 온 친구를 눌러 인사해 보세요.':'별을 톡 눌러 인사해 보세요.'}</p>
 ${d.stored?'<p class="note114">보관함에서 쉬고 있어요. 쉬는 동안 골드 생산은 멈춰요.</p>':''}`
}
function clue110(d,preparing){
 if(preparing)return d.stored?'<button class="text-button fast114" data-page="room">지금은 그대로 두기</button>':''
 const target=targetDust(state)
 if(!target||knownDust(state,target.id)||completedSpecies(state,target.id))return ''
 return '<button type="button" class="text-button fast114" data-detail="'+esc(target.id)+'">'+esc(target.name)+' 단서 보기 →</button>'
}
function animate114(d){
 welcomeMotion114(d)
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
  pose.expressionTimer=setTimeout(()=>{pose.classList.add('smile114');pose.expressionTimer=setTimeout(()=>pose.classList.remove('smile114'),980)},x===d?1990:x.uid%2?650:1100)
  if(x===d)return
  const side=v.classList.contains('slot1')?1:-1
  const early=i===0
  const node=v.querySelector('.pose114')
  const lean='translate('+side*distance*(early?.44:.16)+'px,'+(early?-18:-6)+'px) rotate('+(side*14)+'deg)'
  node.animate(['none',lean,lean,'none'].map(transform=>({transform})),{duration:1550,delay:early?160:490,easing:'ease-in-out'})
  if(x===peer){
   for(const n of [child,node])gesture114(n,pose110(x),2140)
  }else{
   const seq=pose110(x)
   gesture114(node,seq,2140+i*150)
   if(!peer&&i===0)gesture114(child,seq,2900)
  }
 })
}
function pose110(star){
 const place=personality(star.id).favorite.id
 return ['rug','musicbox','windchime'].includes(place)?'o':['lamp','basket','hourglass'].includes(place)?'j':'s'
}
function answer114(d,uid){
 const host=$('#arrival114')
 if(!host)return
 const actors=[...host.querySelectorAll('[data-uid]')].map(el=>state.dusts.find(z=>z.uid===Number(el.dataset.uid))).filter(Boolean)
 const buddy=actors.find(z=>z.uid!==d.uid&&z.uid===uid)||actors.find(z=>z.uid!==d.uid&&z.uid===state.selectedUid)||actors.find(z=>z.uid!==d.uid)
 const from=uid===d.uid||!buddy?d:buddy,to=from===d?buddy:d
 const seq=pose110(from),reply=seq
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
 if(to){act(to,reply,seq.length*550)}
 $('.echo114').textContent=label114(from)+' '+words114(seq)+(to?' → '+label114(to)+' '+words114(reply):'')
}
function label114(d){return dustName(d)+' #'+d.uid}
function words114(seq){return [...seq].map(c=>({j:'폴짝',s:'살랑',o:'빙글'}[c])).join(' · ')}
