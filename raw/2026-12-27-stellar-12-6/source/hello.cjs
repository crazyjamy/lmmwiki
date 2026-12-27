module.exports=(js,welcome,html)=>{
const inject=(s,a,b)=>{if(!s.includes(a))throw Error(a);return s.replace(a,()=>b)}
welcome=inject(welcome,'export function welcomeMove(star) {',`
const kinds=['spin','hop','sway']
function read(d){
 const h=d.firstHello
 if(!h||!kinds.includes(h.move))return {}
 const g=h.guest
 return {move:h.move,guest:g&&Number.isSafeInteger(g.uid)&&g.uid>0&&typeof g.id==='string'&&typeof g.nickname==='string'?g:null}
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
 d.firstHello={move,guest:guest?{id:guest.id,uid:guest.uid,nickname:guest.nickname||''}:null}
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
js=inject(js,'const writing=save();\n welcomeNewStar(result.dust,firstDiscovery);','let writing;try{welcomeNewStar(result.dust,firstDiscovery)}finally{writing=save()}')
js=inject(js,'import {startWelcome}', 'import {startWelcome,moveLabel,greetPose,firstVisitor}')
js=inject(js,'function storedStars()',`function firstHello(d,profile=false){
 const guest=firstVisitor(d)
 const who=guest&&(state.dusts.find(v=>v.uid===guest.uid&&v.id===guest.id)||guest)
 const label=moveLabel(d,tripCopy)
 const friend=who?'#'+who.uid+' '+(who.nickname||displayCopy(dustName(who))):''
 if(profile)return friend?'<p class="help-text first-memory">'+esc(tripCopy('첫 마중 · '+friend+'  /  내 인사 · '+label,'First welcome · '+friend+'  /  My greeting · '+label))+'</p>':''
 return '<button class="hello-again" type="button" data-hello="'+d.uid+'" aria-label="'+esc('#'+d.uid+' '+dustName(d)+' · '+label+' '+tripCopy('인사 다시 보기','replay greeting'))+'">'+dustPortrait(d,journeyComplete(d))+'<small>'+label+' ↻</small></button>'
}
document.addEventListener('input',e=>{
 if(e.target.id!=='findStar')return
 const q=e.target.value.toLocaleLowerCase().trim()
 let count=0
 for(const row of document.querySelectorAll('#storagePanel .storage-card')){
  const b=row.querySelector('[data-hello]')
  if(!b)continue
  const ok=/^#?\\d+$/.test(q)?b.dataset.hello===q.replace('#',''):row.dataset.lookup.includes(q)
  row.hidden=!ok
  if(ok)count++
 }
 document.querySelector('#starHits').textContent=count?tripCopy(count+'마리',count+' found'):tripCopy('찾는 별이 없어요','No matches')
})
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-hello]')
 if(!button)return
 const d=state.dusts.find(v=>v.stored&&v.uid===Number(button.dataset.hello))
 if(!d)return
 const face=button.firstElementChild
 face.getAnimations().forEach(a=>a.cancel())
 if(!reduced.matches&&userPrefs.visualEffects)greetPose(face,d,1,0,motionMs(getComputedStyle(face),'duration-extra-long3'))
 button.lastElementChild.textContent=moveLabel(d,tripCopy)+'! ♡'
 clearTimeout(button.back)
 button.back=setTimeout(()=>{button.lastElementChild.textContent=moveLabel(d,tripCopy)+' ↻'},motionMs(getComputedStyle(face),'duration-extra-long4'))
})
function storedStars()`)
js=inject(js,'${pairShelf()}${all.length?', '${pairShelf()}${all.length>=5?\`<div class="star-search"><input type="search" id="findStar" aria-label="보관한 별 찾기" placeholder="${tripCopy("이름 · 별명 · 번호 · 인사","Name · number · greeting")}"><output id="starHits" for="findStar">${tripCopy(all.length+"마리",all.length+" found")}</output></div>\`:""}${all.length?')
js=inject(js,'<article class="storage-card" data-card-surface="row">${dustPortrait(d,journeyComplete(d))}', '<article class="storage-card" data-card-surface="row" data-lookup="${esc([getDust(d.id).name,displayCopy(getDust(d.id).name),dustName(d),moveLabel(d,tripCopy)].join(" ").toLocaleLowerCase())}">${firstHello(d)}')
js=inject(js,'<div class="star-profile-body">${hero}','<div class="star-profile-body">${hero}${star?firstHello(star,true):""}')
html=html.replace('</head>',`<style>
#main #storagePanel .storage-row-group>.storage-card[hidden]{display:none}
#main #storagePanel .storage-row-group>.storage-card>.hello-again{height:auto;min-height:64px;padding:0;border:0;background:none;display:grid;justify-items:center;align-content:center;color:var(--color-currency-gold)}
.hello-again .dust-art{width:46px;height:46px}
.hello-again small{font-size:12px;white-space:nowrap}
@container (min-width:300px){
 #main #storagePanel .storage-row-group>.storage-card{grid-template-columns:48px minmax(0,1fr) auto}
 #main #storagePanel .storage-row-group .storage-actions{grid-column:3;max-width:156px}
}
#main #storagePanel .storage-row-group .storage-card h2{line-height:1.3}
.star-search{margin-bottom:10px;display:flex;align-items:center;gap:8px}
.star-search input{flex:1;min-width:0;width:100%;padding:10px 14px;font:inherit;border:1px solid var(--color-outline);background:var(--color-surface);color:inherit;border-radius:22px;min-height:44px}
.star-search input::placeholder{color:var(--color-text-secondary)}
.star-search output{font-size:13px;max-width:70px}
.storage-card.just-met{border-radius:14px}
#main #storagePanel .storage-card.just-met{outline-offset:4px}
#storagePanel .storage-card h2{overflow-wrap:anywhere}
</style></head>`)
return {js,welcome,html}
}
