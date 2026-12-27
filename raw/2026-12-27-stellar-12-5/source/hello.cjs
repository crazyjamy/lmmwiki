module.exports=(js,welcome,html)=>{
const inject=(s,a,b)=>{if(!s.includes(a))throw Error(a);return s.replace(a,()=>b)}
welcome=inject(welcome,'export function welcomeMove(star) {',`
const kinds=['spin','hop','sway']
const key=d=>'firstHello.'+d.uid+'.'+d.id
function read(d){
 try{return JSON.parse(window.demo114.getItem(key(d)))||{}}catch{return {}}
}
export function welcomeMove(d){
 const move=read(d).move
 return kinds.includes(move)?move:originalMove(d)
}
function remember(s,d,guest){
 const base=originalMove(d)
 const used=new Set(s.dusts.filter(v=>v.uid!==d.uid&&v.id===d.id).map(welcomeMove))
 const order=kinds.map((_,i)=>kinds[(kinds.indexOf(base)+i)%3])
 const move=order.find(k=>!used.has(k))||order[(d.uid-1)%3]
 try{window.demo114.setItem(key(d),JSON.stringify({move,guest:guest?{id:guest.id,uid:guest.uid,nickname:guest.nickname||''}:null}))}catch{}
}
export function firstVisitor(d){return read(d).guest}
export function moveLabel(d,t){
 return {spin:t('빙글','Spin'),hop:t('폴짝','Hop'),sway:t('살랑','Sway')}[welcomeMove(d)]
}
export function greetPose(face,d,dir,delay,duration){
 const move=welcomeMove(d)
 const lean='translate('+dir*9+'px, 4px) rotate('+dir*14+'deg)'
 const pose={hop:'translateY(-22px)',spin:'rotate('+dir*180+'deg)',sway:'translateX('+dir*12+'px) rotate('+dir*24+'deg)'}[move]
 face.animate(['none',lean,'none',pose,move==='spin'?'rotate('+dir*360+'deg)':'none'].map(transform=>({transform})),{delay,duration,easing:'ease-in-out'})
}
function originalMove(star) {`)
welcome=inject(welcome,' const sign=mate',' remember(state,dust,mate?.d)\n const sign=mate')
welcome=welcome.replace(/  const move=welcomeMove\(leader\)[\s\S]*?  for\(const a of cast\)/,`  const answer=mate&&(leader===dust?mate.d:dust)
  const line=d=>(mate?.d.id===dust.id?'#'+d.uid:name(d))+' '+moveLabel(d,t)+'!'
  words.querySelector('span').textContent=line(leader)+(answer?'  '+line(answer):'')
  for(const a of cast)`).replace(/   const lean=[\s\S]*?a.face.animate[^\n]+/,'   greetPose(a.face,a.d,dir,a.d===leader?0:beat,retreat)')
js=inject(js,'import {startWelcome}', 'import {startWelcome,moveLabel,greetPose,firstVisitor}')
js=inject(js,'function storedStars()',`function firstHello(d,profile=false){
 const guest=firstVisitor(d)
 const who=guest&&(state.dusts.find(v=>v.uid===guest.uid&&v.id===guest.id)||guest)
 const label=moveLabel(d,tripCopy)
 const friend=who?'#'+who.uid+' '+(who.nickname||displayCopy(dustName(who))):''
 if(profile)return friend?'<p class="help-text first-memory">'+esc(tripCopy('첫 마중 · '+friend+'  /  내 인사 · '+label,'First welcome · '+friend+'  /  My greeting · '+label))+'</p>':''
 return '<button type="button" class="hello-again" data-hello="'+d.uid+'" aria-label="'+esc(tripCopy(dustName(d)+' '+label+' 인사 다시 보기',dustName(d)+' · Replay '+label))+'">'+label+' '+tripCopy('인사','greeting')+' ↻</button>'+(friend?'<small class="met-by">'+esc(tripCopy('첫 마중 · ','First welcome · ')+friend)+'</small>':'')
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-hello]')
 if(!button)return
 const d=state.dusts.find(v=>v.stored&&v.uid===Number(button.dataset.hello))
 if(!d)return
 const face=button.closest('.storage-card').firstElementChild
 face.getAnimations().forEach(a=>a.cancel())
 if(!reduced.matches&&userPrefs.visualEffects)greetPose(face,d,1,0,motionMs(getComputedStyle(face),'duration-extra-long3'))
 button.textContent=moveLabel(d,tripCopy)+'! ♡'
 clearTimeout(button.back)
 button.back=setTimeout(()=>{button.textContent=moveLabel(d,tripCopy)+' '+tripCopy('인사','greeting')+' ↻'},motionMs(getComputedStyle(face),'duration-extra-long4'))
})
function storedStars()`)
js=inject(js,' / 5</span></div><div class="storage-actions"',' / 5</span>${firstHello(d)}</div><div class="storage-actions"')
js=inject(js,'<div class="star-profile-body">${hero}','<div class="star-profile-body">${hero}${star?firstHello(star,true):""}')
html=html.replace('</head>',`<style>
.storage-card .hello-again{display:block;min-height:44px;padding:0 10px;margin:3px 0;background:var(--color-secondary-container);border:1px solid var(--color-outline);border-radius:var(--radius-pill);font-size:var(--text-body);color:var(--color-currency-gold)}
.storage-card .met-by{display:block;font-size:var(--type-metadata);overflow-wrap:anywhere}
.storage-card.just-met{border-radius:14px}
.storage-card.just-met>div:last-child{padding-right:4px;padding-bottom:4px}
</style></head>`)
return {js,welcome,html}
}
