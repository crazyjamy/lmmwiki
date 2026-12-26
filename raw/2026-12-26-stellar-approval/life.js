function greet(){
 const a=el('portrait').querySelector('.pet-gaze')
 if(!a||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(a,base,3)
 const begin=performance.now()
 function tick(t){
  if(!a.isConnected)return
  if(t-begin>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[1].happy,base,Math.max(0,t-begin)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
const el=id=>document.getElementById(id),q=x=>document.querySelector(x),area=q('section')
const info=id=>pub.DUSTS.find(i=>i.id===id),pic=(id,k)=>svg(catalogue.find(x=>x.id===id),k)
const examples={first:'첫 보관',many:'보관 249마리',friends:'친구 51마리'}
const [variant,fixture]=location.hash.slice(1).split('-'),direct=variant!=='a'
const scene=Object.hasOwn(examples,fixture)?fixture:'first',key='stellar.review.1.'+(direct?'b':'a')+'.'+scene
function seed(){
 const now=Date.now(),t=now-600000,s=pub.createState(t)
 const n={first:1,many:261,friends:51}[scene]
 s.roomLevel={first:1,many:6,friends:3}[scene]
 for(let i=1;i<n;i++){
  const at=t+2000*i
  if(!pub.mix(s,{},at,()=>((i%49)+.5)/50).ok||!pub.finishMix(s,at+1500))throw Error('예시 생성 실패')
 }
 if(scene!=='first'){s.dusts[0].xp=2;s.dusts[0].readStories=[0]}
 if(scene==='friends')s.roomLevel=4
 s.selectedUid=1
 return {s:pub.restore(JSON.stringify(s),now),last:0}
}
let run
try{run=JSON.parse(localStorage.getItem(key))}catch{}
run??=seed()
let page=run.s.pending?'wait':'home',timer,source='box',seen=0,focusUid=0,previous='home',note=''
const anchors={},all=()=>run.s.dusts,star=u=>all().find(x=>x.uid===u),box=()=>all().filter(x=>x.stored)
const name=d=>info(d.id).name+' #'+d.uid,place=d=>d.stored?'보관함':'방'
const btn=(a,t,c='full')=>'<button class="'+c+'" data-a="'+a+'">'+t+'</button>'
const hero=(d,a)=>'<div class="sky"><button class="star chosen" id="portrait" data-a="'+a+'">'+pic(d.id,d.uid)+'<span>'+(page==='result'||page==='detail'?(d.stored?'보관함에서 쉬는 중':'방에서 함께하는 중'):name(d))+'</span></button></div>'
const sheet=x=>'<div class="sheet">'+x+'</div>'
const target=u=>area.querySelector('[data-uid="'+u+'"]')
function list(p){
 const entries=p==='box'?box():all()
 return '<h2>'+(p==='box'?'보관함':'친구들')+' · '+entries.length+'마리</h2><small>'+(p==='box'?'보관 중에는 골드 생산이 쉬어요.':'만난 순서로 모아 봐요.')+'</small>'+
 entries.map(d=>'<button class="row'+(focusUid===d.uid?' mark':'')+'" data-uid="'+d.uid+'" data-a="open:'+d.uid+'">'+pic(d.id,'r'+d.uid)+'<div>'+name(d)+'<small>'+place(d)+' · Lv.'+pub.level(d.xp)+(focusUid===d.uid?' · 방금 만난 친구':'')+'</small></div>›</button>').join('')+
 (!entries.length?'<p>아직 쉬는 친구가 없어요.</p>':'')
}
function remember(row){
 const adj=row.nextElementSibling||row.previousElementSibling
 anchors[page]={uid:+row.dataset.uid,neighbor:+adj?.dataset.uid,top:row.getBoundingClientRect().top-area.getBoundingClientRect().top}
}
function restorePosition(){
 const pin=anchors[page],x=target(focusUid)
 if(x){area.scrollTop+=x.getBoundingClientRect().top-area.getBoundingClientRect().top-(area.clientHeight-x.offsetHeight)/2;return}
 if(!pin)return
 const row=target(pin.uid)||target(pin.neighbor)
 if(row)area.scrollTop+=row.getBoundingClientRect().top-area.getBoundingClientRect().top-Math.min(pin.top,area.clientHeight-row.offsetHeight)
}
function save(n){
 try{localStorage.setItem(key,JSON.stringify(n));el('warn').textContent='';run=n;return true}
 catch{el('warn').textContent='저장 공간을 확인해 주세요. 이전 기록은 그대로예요.';return false}
}
function go(dest,msg=''){
 clearTimeout(timer);page=dest;note=msg
 const s=run.s,d=star(s.selectedUid),last=star(run.last),v=star(seen)
 const inList=['box','friends'].includes(page)
 q('header').innerHTML='<b>✧　별이 머무는 곳</b>'+btn('lab',(direct?'B':'A')+' · 비교 설정','bare')
 q('nav').innerHTML=['home','friends','box'].map((a,i)=>btn(a,['내 방','친구들','보관함 '+box().length][i],a===page?'on':'bare')).join('')
 q('nav').hidden=false
 area.className=inList?'':'home'
 let h=''
 if(page==='home'){
  h='<div><small class="caption">은하계　·　Lv.'+s.roomLevel+'</small><h1>함께 있는 밤</h1><small>도감 '+s.collectionBook.discovered.length+' / 50종　·　친구 '+all().length+'마리</small></div>'+hero(d,'pet')+
  '<div class="panel"><div role="status" class="quiet">'+(note||info(d.id).quote)+'</div><div class="line">'+btn('pet','쓰다듬기','')+btn('mix','무료 만남','primary')+'</div></div>'
 }else if(page==='wait'){
  h=sheet('<h2>별빛이 모이고 있어요</h2><div id="retry"></div>')
  timer=setTimeout(finish,Math.max(0,s.pending.end-Date.now()+5))
 }else if(page==='result'){
  const prep=pub.nextGoal(s).id==='story'
  const cta=prep?btn('story','첫 이야기 준비하기','full primary'):btn(direct?'jump':last.stored?'plain':'home',last.stored?'보관함에서 만나기':'우리 은하계로 데려가기','full primary')
  h='<div><small class="caption">'+(run.found?'새로운 종류 발견':'같은 모습의 새 친구')+'</small><h1>'+(direct?name(last):info(last.id).name)+'</h1></div>'+hero(last,'hello')+
   '<div class="panel"><p>'+(note||'“'+(run.found?pub.firstGreeting(info(last.id)):info(last.id).quote)+'”')+'</p><small>'+'함께하는 친구 '+all().length+'마리 · 도감 '+s.collectionBook.discovered.length+'/50종</small>'+cta+(direct&&prep?btn('jump',last.stored?'보관함에서 만나기':'방에서 만나기'):'')+'</div>'
 }else if(page==='story'){
  const goal=pub.nextGoal(s)
  h=sheet('<small>첫 이야기 준비</small><h2>'+goal.title+'</h2><p>'+goal.description+'</p>'+btn('result','만남 결과로')+btn('home','방으로'))
 }else if(inList)h=list(page)
 else if(page==='detail'){
  const canTake=v.stored&&all().length-box().length<pub.roomCapacity(s)
  h='<div><small class="caption">'+place(v)+'　·　Lv.'+pub.level(v.xp)+'</small><h1>'+name(v)+'</h1></div>'+hero(v,'hello')+'<div class="panel"><p class="quiet" role="status">'+(note||info(v.id).quote)+'</p>'+
   (v.stored?(canTake?btn('take','방으로 데려오기'):'<small>방이 가득 차서 보관함에서 쉬고 있어요.</small>'):btn('select','방에서 만나기'))+
   btn('back','목록으로 돌아가기','full primary')+'</div>'
 }else if(page==='lab'){
  h=sheet('<h2>다시 만나는 별</h2><small>공개 92의 만남 동선을 줄여 비교합니다. 첫 이야기 안내까지만 보여 줘요. 첫 보관 장면은 로제타 두 번, 대량 보관 장면은 프리즘성으로 고정해요.</small>'+
   '<div class="line">'+btn('variant:a','A · 기본',direct?'':'on')+btn('variant:b','B · 바로 찾기',direct?'on':'')+'</div><p>'+(direct?'친구에게 바로 가거나 보관함에서 해당 줄을 찾아요.':'첫 이야기를 우선하고 보관함은 처음부터 열어요.')+'</p>'+
   Object.entries(examples).map(([k,t])=>btn('scene:'+k,t,'full '+(scene===k?'on':''))).join('')+'<p><small>각 조합은 따로 저장돼요. 51마리 장면은 방에 빈자리가 있어요.</small></p>'+btn('reset','이 장면 초기화…','bare')+btn('resume','계속하기','full primary'))
 }else if(page==='reset')h=sheet('이 장면을 처음부터 다시 볼까요?'+btn('clear','처음부터')+btn('lab','취소'))
 area.innerHTML=h;area.scrollTop=0
 if(inList)restorePosition()
 else focusUid=0
 document.querySelectorAll('header button,nav button').forEach(b=>b.disabled=page==='wait')
}
function finish(){
 const n=structuredClone(run),before=n.s.collectionBook.discovered.length
 const hit=pub.finishMix(n.s)
 if(!hit)return go('wait')
 n.last=hit.dust.uid;n.found=n.s.collectionBook.discovered.length>before
 if(save(n)){go('result');greet()}else el('retry').innerHTML=btn('retry','다시 저장')
}
function switchTo(v,k){
 const hash=v+'-'+k
 if(location.hash.slice(1)!==hash)location.hash=hash
 location.reload()
}
document.onclick=e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const [a,v]=b.dataset.a.split(':')
 if(page==='wait'&&a!=='retry')return
 const n=['mix','pet','take','select'].includes(a)?structuredClone(run):null
 switch(a){
 case 'retry':return finish()
 case 'lab':if(!['lab','reset'].includes(page))previous=page;return go('lab')
 case 'variant':return switchTo(v,scene)
 case 'scene':return switchTo(direct?'b':'a',v)
 case 'resume':return go(previous)
 case 'clear':if(save(seed()))location.reload();return
 case 'mix':{
  const index=scene==='many'?49:scene==='first'&&all().length<=2?2:(all().length%49)
  const hit=pub.mix(n.s,{},Date.now(),()=>(index+.5)/50)
  if(!hit.ok)return go('home',hit.message)
  if(save(n))go('wait')
  return
 }
 case 'pet':{
  const z=pub.pet(n.s)
  if(z.ok&&!save(n))return
  go('home',z.ok?'살며시 쓰다듬었어요. ✧ +'+z.amount:z.message)
  if(z.ok)greet();return
 }
 case 'plain':delete anchors.box;return go('box')
 case 'jump':{
  const x=star(run.last)
  if(!x)return go('home')
  focusUid=x.uid
  const listPage=x.stored?'box':'friends'
  if(pub.nextGoal(run.s).id==='story'){seen=x.uid;source=listPage;anchors[source]={uid:x.uid,top:12};return go('detail')}
  return go(listPage)
 }
 case 'open':remember(b);source=page;seen=+v;return go('detail')
 case 'back':return go(source)
 case 'hello':greet();return
 case 'take':if(!pub.takeOutDust(n.s,seen).ok)return go('detail','방에 빈자리가 필요해요.')
 if(save(n))go('home','함께 방으로 돌아왔어요.');return
 case 'select':n.s.selectedUid=seen;if(save(n))go('home');return
 default:go(a)
 }
}
go(page)
