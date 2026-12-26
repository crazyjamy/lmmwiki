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
const modes={'':'도감에서 만나기',hint:'방에도 무료 만남',quiet:'멀리 있는 둘',nap:'움브라와 낮잠',ready:'솔라 귀환'}
const mode=Object.hasOwn(modes,location.hash.slice(1))?location.hash.slice(1):'',key='stellar93.v1.'+mode
const info=id=>pub.DUSTS.find(i=>i.id===id),pic=(id,k)=>svg(catalogue.find(x=>x.id===id),k)
let r,timer
try{r=JSON.parse(localStorage.getItem(key))}catch{}
function receive(run,now){
 const s=run.s,t=s.starTrips.trip
 if(!t||!pub.pendingReturns(s,now))return false
 const d=s.dusts.find(x=>x.uid===t.uid),n=s.life.postcards.length,h=s.life.afterwords.length
 if(!pub.collectTrip(s,now,()=>.9))return false
 const day=new Date(now+32400000).toISOString().slice(0,10),card=s.life.postcards.length>n?s.life.postcards[0]:null
 pub.light(s,info(d.id).name,!!card,day)
 pub.creditReturn(s,info(d.id).name,day,d.id)
 pub.clearFinishedGoal(s,day)
 const e=s.life.afterwords.length>h&&s.life.afterwords.find(a=>a.uid===d.uid&&a.kind==='route')
 run.receipt={...pub.expeditionHistory(s)[0],uid:t.uid,card,echo:e?pub.afterwordScene(d,e):null}
 return true
}
function fresh(){
 const now=Date.now(),t=now-120000,s=pub.createState(t)
 for(let i=1;i<=2;i++){
  pub.mix(s,{},t+i*2000,()=>(mode==='nap'?1.5:2.5)/50)
  pub.finishMix(s,t+i*2000+1500)
 }
 pub.swapStoredDust(s,3,2,t+8000)
 const run={s,page:'home',time:0,next:18000,book:mode==='nap'?'soot':'pink',scroll:0,seen:0,start:now,events:[],memory:{2:'손을 흔드니 살랑살랑 마주 흔들었어요',3:'손끝을 따라 살짝 기울었어요'}}
 s.roomPositions.dust={1:{x:42,y:50},2:{x:54,y:50},3:{x:54,y:50}}
 if(mode==='quiet')s.roomPositions.dust[1].x=18
 if(mode==='ready'){
  const d=s.dusts[0],seq=[0,0,.99,0]
  s.selectedUid=d.uid===3?1:3
  if(!pub.depart(s,d,pub.level(d.xp),info(d.id).essence,()=>seq.shift()??.9,t+12000))throw Error('출발 실패')

 }
 return run
}
const away=d=>d.uid===r.s.starTrips?.trip?.uid
const here=()=>room().filter(d=>!away(d))
function news(){
 const t=r.s.starTrips?.trip
 if(t){pub.goldProduction(r.s,find(t.uid));return button('claim',pic(find(t.uid).id,'arrive')+'<div><b>'+name(find(t.uid))+' 귀환</b><small>탐험 보상이 도착했어요</small></div><strong>받기</strong>','arrival')}
 if(r.receipt)return button('history','지난 귀환　·　'+name(find(r.receipt.uid))+'　›','bare')
 return ''
}
function receipt(p){
 const e=r.receipt,d=find(e.uid),loot=e.loot.map(a=>(a.label||a.id)+' +'+a.amount).join(' · ')
 const quote=e.echo?.body.match(/“[^”]+”/)?.[0]
 return '<small>'+(p==='history'?'지난 귀환 · 수령 완료':'탐험 보상을 받았어요')+'</small><div class="portrait" id="portrait">'+pic(d.id,'arrived')+'</div><h1>'+name(d)+'</h1><p>'+e.destination+' · '+e.result+'</p><b>'+loot+'</b>'+(quote?'<p>'+quote+'</p>':'')+
 (e.card?'<details><summary>엽서 · '+e.card.title+'</summary><p>'+e.card.text+'</p></details>':'')+
 (e.echo?'<details><summary>후일담 · '+e.echo.title+'</summary><p>'+e.echo.body+'</p></details>':'')+
 button('home','방으로 돌아가기','primary full')+
 (!d.stored&&r.s.selectedUid!==e.uid?button('visit:'+e.uid,name(d)+' 곁으로','bare'):d.stored?button('visit:'+e.uid,'보관함에서 보기','bare'):'')
}
r??=fresh()
if(!r.s.pending){r.page='home';r.note=''}
r.events.push([Math.round((Date.now()-r.start)/1000),'방문 시작'])
const save=()=>{try{localStorage.setItem(key,JSON.stringify(r))}catch{el('warn').textContent='저장할 수 없어 이 창에서만 이어져요.'}}
const all=()=>r.s.dusts,find=u=>all().find(x=>x.uid===u),room=()=>all().filter(x=>!x.stored),box=()=>all().filter(x=>x.stored)
const name=d=>info(d.id).name+' #'+d.uid,count=()=>new Set(all().map(d=>d.id)).size
const memo=d=>r.memory[d.uid]||['','처음부터 곁에 있던 친구','두 번째로 만난 친구','세 번째로 만난 친구'][d.uid]||d.uid+'번째로 만난 친구'
const button=(a,t,c='')=>'<button data-a="'+a+'" class="'+c+'">'+t+'</button>'
const row=(d,a)=>button(a,pic(d.id,'r'+d.uid)+'<div>'+name(d)+'<small>'+(d.stored?'보관함':'방')+' · '+memo(d)+'</small></div>›','row')
function log(a){r.events.push([Math.round((Date.now()-r.start)/1000),a]);save()}
function go(p,note=''){r.page=p;r.note=note;draw()}
function petStar(d,stroke){
 r.s.selectedUid=d.uid
 const hit=pub.pet(r.s,Date.now(),d.uid)
 if(!hit.ok){go('home',hit.message);return}
 const last=r.memory[d.uid]
 r.memory[d.uid]=stroke?'손끝을 따라 살짝 기울었어요':'톡 건드리니 살짝 뛰어올랐어요'
 go('home',(last===memo(d)?(stroke?'이번에도 손끝에 살짝 기댔어요':'또 한 번 폴짝 뛰었어요'):memo(d))+' · ✧ +'+hit.amount)
 const star=el('portrait').querySelector('svg')
 if(!reduced)star.animate(stroke?[{transform:'rotate(0)'},{transform:'rotate(12deg) scale(.93)'},{transform:'rotate(0)'}]:[{transform:'translateY(0)'},{transform:'translateY(-24px)'},{transform:'translateY(0)'}],{duration:620})
 greet()
}
function birth(recipe={}){
 const result=pub.mix(r.s,recipe,Date.now(),Math.random)
 if(!result.ok)return go('home',result.message)
 go('wait')
}
function finish(){
 const x=pub.finishMix(r.s)
 if(!x)return draw()
 r.seen=x.dust.uid;r.isNew=x.isNew
 log('탄생 '+name(x.dust));go('result')
}
function clock(){
 const b=el('collect')
 if(!b)return
 const d=find(r.s.selectedUid),g=pub.goldProduction(r.s,d)
 b.disabled=!g.cycles;b.textContent=g.cycles?'골드 받기 +'+g.amount:'골드 모으는 중'
}
// Only time spent with the room or book open advances the proposed scene.
let stamp=Date.now(),lastSave=stamp
const playing=()=>r.game?.live, goal=()=>r.s.collectionBook.target
const pairText=e=>e.ids.map(i=>name(find(i))).join(' · ')
function sceneTick(){
 const now=Date.now(),delta=Math.max(0,Math.min(1000,now-stamp));stamp=now
 if(document.hidden||!['home','book'].includes(r.page))return
 r.time+=delta
 if(playing()){
  if(r.time-r.game.at>=12000){
   r.game.live=false
   r.past={...r.game}
   log('완료 '+pairText(r.game)+' '+r.game.kind+(r.game.kind==='play'?' 먼저 #'+r.game.lead:''));paintScene()
  }
 }else if(r.time>=r.next){
  const scene=pub.lifeScene(r.s)
  const first=Array.from(scene.values()).find(z=>z.pair)
  if(first&&mode!=='quiet'){
   const ids=[first.d.uid,first.pair.other.uid]
   const repeat=r.past?.ids.join()===ids.join()
   const lead=repeat&&r.past.lead===ids[0]?ids[1]:ids[0]
   r.game={live:true,at:r.time,ids,kind:first.pair.kind,lead}
   r.next=r.time+98000
   log('시작 '+pairText(r.game)+' '+r.game.kind);paintScene()
  }else r.next=r.time+2000
 }
 if(now-lastSave>=3000){lastSave=now;save()}
}
function stopScene(){
 if(!playing())return
 log('중단 '+pairText(r.game));r.game=null;r.next=r.time+18000
}
function paintScene(){
 const sky=q('.sky'),line=el('sceneLine'),e=playing()?r.game:r.past
 if(!line)return
 const live=playing(),nap=e?.kind==='nap'
 const label=nap?'나란히 낮잠':'그림자 놀이'
 if(sky){
  sky.dataset.act=live?e.kind:''
  sky.dataset.reverse=live&&e.lead===e.ids[1]?'yes':'no'
  sky.style.setProperty('--offset',live?(e.at-r.time)+'ms':'0ms')
  if(live&&(!reduced||nap)){
   for(const [i,a] of Array.from(sky.querySelectorAll('.pet-gaze')).entries()){
    const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(a,base,3)
    function faceFrame(){
     if(!a.isConnected)return
     if(!playing()||e!==r.game){fx.reset();return}
     const elapsed=(r.time-e.at+(e.ids[i]===e.lead?0:2500))%5000
     if(nap)fx.draw({face:profiles.rest,opacity:1})
     else fx.draw(sampleGiftFace(plans[i].happy,base,elapsed))
     requestAnimationFrame(faceFrame)
    }
    faceFrame()
   }
  }
 }
 line.className=live?'live':''
 if(!e){
  line.textContent=sky?'도감 '+count()+' / 50종　·　친구 '+all().length+'마리':'별을 고르면 단서를 볼 수 있어요'
  line.disabled=true;line.dataset.a='';return
 }
 line.disabled=false
 line.dataset.a=live&&!sky?'home':'memory'
 line.innerHTML='<span>'+pairText(e)+'</span>　'+label+(live?' 중':' 기록')+' ›'
}
function bookView(focus){
 const copies=all().filter(z=>z.id===focus.id)
 const pinned=goal()===focus.id
 const tools=copies.length?'<div class="copies">'+(pinned?button('pin','목표 해제'):'')+copies.map(z=>button('visit:'+z.uid,'#'+z.uid+' · '+(z.stored?'보관함':away(z)?'귀환 대기':'방'))).join('')+'</div>':
 '<div class="line">'+button('pin',pinned?'목표 해제':'목표로 두기',pinned?'':'primary')+button('recipe','재료 보기')+'</div>'
 area.innerHTML='<div class="ledger"><div class="top"><b>'+(goal()?'목표 · '+info(goal()).name:'별 도감 · '+count()+'/50종')+'</b>'+button('random','무료 만남','bare gold')+'</div><h2>'+focus.name+(copies.length?' · '+copies.length+'마리':'')+'</h2><small>'+(copies.length?focus.story:pub.recipeHint(focus.id))+'</small>'+tools+'</div><button id="sceneLine"></button><div id="shelf"><div class="grid">'+pub.DUSTS.map((a,i)=>{
 const n=all().filter(z=>z.id===a.id).length
 return button('pick:'+a.id,'<div class="'+(n?'':'dim')+'">'+pic(a.id,'a'+i)+'</div>'+a.name+'<small>'+(goal()===a.id?'✦ 나의 목표':n?n+'마리':'조합 단서')+'</small>',a===focus?'mark':'')
 }).join('')+'</div></div>'
 const shelf=el('shelf')
 shelf.scrollTop=r.scroll
 shelf.onscroll=()=>{if(shelf.isConnected){r.scroll=shelf.scrollTop;save()}}
}
function ingredients(d){
 const tables={group:pub.GROUPS,rarity:pub.RARITIES,essence:pub.ESSENCES}
 const needs=pub.materialNeeds(r.s,d.id)
 return '<b>재료로 만나기</b><h1>'+d.name+'</h1><p>'+pub.recipeHint(d.id)+'</p><small>필요한 수량 / 가진 수량</small>'+needs.map(x=>'<div class="cost"><span>'+tables[x.key].find(z=>z.id===x.id).name+'</span><b>'+x.need+' / '+x.have+'</b></div>').join('')+
 (needs.some(x=>x.missing)?'<p>재료가 더 필요해요.</p>':button('make','재료를 써서 만나기','primary full'))+button('book','도감으로','full')
}
function memory(){
 const e=playing()?r.game:r.past
 const nap=e.kind==='nap'
 return '<small>'+(playing()?'지금 함께하는 중':'함께 보낸 시간')+'</small><h1>'+(nap?'나란히 낮잠':'그림자 놀이')+'</h1><div class="grid">'+e.ids.map(uid=>{const d=find(uid);return '<div>'+pic(d.id,'pair'+uid)+'<b>'+name(d)+'</b></div>'}).join('')+'</div><p>'+(playing()?'방으로 돌아가면 계속 볼 수 있어요.':nap?'나란히 눈을 감고 한숨 쉬었어요.':name(find(e.lead))+' 먼저 폴짝! 옆에서 따라 뛰자 두 그림자가 잠깐 하나가 됐어요.')+'</p>'+button('home','방으로','full')+button('book','도감 이어 보기','primary full')
}

function trace(){
 let start=0
 return r.events.map(([sec,a])=>{
  if(a==='방문 시작'||a==='다시 보기'){start=sec;return '<hr>장면 시작 후 '+sec+'초 · '+a}
  return (sec-start)+'초　'+a
 }).join('<br>')
}
function draw(){
 clearTimeout(timer)
 const s=r.s,d=find(s.selectedUid),p=r.page,x=find(r.seen),total=count(),cap=pub.roomCapacity(s),focus=info(r.book)
 q('header').innerHTML='<b>✦　'+'첫빛 성단'+'</b><small>✧ '+s.sparkles+'　◉ '+s.gold+'</small>'+button('lab','체험 설정')
 q('header button').disabled=p==='wait'
 const normal=['home','book','box','result'].includes(p)
 q('nav').style.display=normal?'flex':'none'
 q('nav').innerHTML=[['home','방 '+room().length+'/'+cap],['book','도감 '+total+'/50'],['box','보관함 '+box().length]].map(([v,t])=>button(v,t,p===v?'on':'')).join('')
 area.className=p==='book'?'book':p==='home'||p==='result'||!normal?'home':''
 const frame=html=>'<div class="sheet">'+html+'</div>'
 const title='<small>도감 '+total+' / 50종　·　친구 '+all().length+'마리</small>'
 if(p==='home'){
 area.innerHTML='<button id="sceneLine"></button><div class="sky">'+here().map(z=>'<button class="star '+(z===d?'chosen':'')+'" '+(z===d?'id="portrait"':'')+' data-a="star:'+z.uid+'">'+pic(z.id,z.uid)+'<span>'+name(z)+'</span></button>').join('')+'</div><div class="panel" aria-live="polite"><b>'+name(d)+'</b><p>'+(r.note|| (r.memory[d.uid]?'지난 인사 · '+memo(d):'“'+info(d.id).quote+'”'))+'</p><small>'+(r.note?'': '별을 문지르거나 톡 건드려 보세요.')+'</small><div class="line">'+button('pet','쓰다듬기')+'<button data-a="gold" id="collect"></button></div></div>'+(goal()?button('goal','✦　'+info(goal()).name+(all().some(x=>x.id===goal())?' 도감 보기　›':' 단서 이어 보기　›'),'quick'):'')+(mode==='hint'?button('random','무료 만남','quick'):'')+news()
 clock()
 }else if(p==='received'||p==='history'){
 area.innerHTML=frame(receipt(p))
 }else if(p==='wait'){
 area.innerHTML='<h1>✧　빛이 모이고 있어요</h1>';timer=setTimeout(finish,Math.max(0,s.pending.end-Date.now()))
 }else if(p==='result'){
 area.innerHTML=frame('<b>'+(r.isNew?'새로운 종류 발견':'같은 모습의 새 친구')+'</b><div class="portrait">'+pic(x.id,'new')+'</div><h1>'+name(x)+'</h1><p>“'+pub.firstGreeting(info(x.id))+'”</p>'+title+'<h2>'+(x.stored?'보관함에서 쉬고 있어요':'방에 자리를 잡았어요')+'</h2><small>'+(x.stored?'방 두 자리가 찼어요. 보관 중에는 골드 생산이 멈춰요.':'방에서 골드를 모으기 시작했어요.')+'</small>'+button('visit:'+x.uid,name(x)+' 만나기','primary full'))
 }else if(p==='book'){
 bookView(focus)
 }else if(p==='recipe'){
 area.innerHTML=frame(ingredients(focus))
 }else if(p==='random'){
 area.innerHTML=frame('<b>무료 만남</b><h1>어떤 별이 찾아올까요?</h1><p>50종 중 무작위로 한 친구를 만나요.<br>목표를 정해도 확률은 같아요.</p><small>방이 차서 새 친구는 보관함에서 쉬어요.</small>'+button('birth','무료로 만나기','primary full')+button('backFree','돌아가기','full'))
 }else if(p==='memory'){
 area.innerHTML=frame(memory())
 }else if(p==='box'){
 area.innerHTML='<h1>보관함　'+box().length+' / '+pub.storageCapacity(s)+'</h1>'+title+'<p>쉬는 동안 골드 생산은 멈춰요.<br>모아 둔 골드와 추억은 그대로예요.</p>'+(box().map(z=>row(z,'visit:'+z.uid)).join('')||'<p>아직 쉬는 친구가 없어요.</p>')
 }else if(p==='detail'){
 area.innerHTML=frame('<small>보관함 · 골드 생산 정지</small><div class="portrait" id="portrait">'+pic(x.id,'rest')+'</div><h1>'+name(x)+'</h1><p>'+memo(x)+'</p>'+title+button('wave','손 흔들기','primary full')+button('choose','방으로 데려오기','full')+button('box','그대로 쉬게 하기','bare'))
 }else if(p==='choose'){
 area.innerHTML=frame('<b>'+name(x)+' · 보관함</b><h2>누구와 자리를 바꿀까요?</h2>'+here().map(z=>row(z,'out:'+z.uid)).join('')+button('box','그대로 쉬게 하기','bare'))
 }else if(p==='confirm'){
 const y=find(r.out)
 area.innerHTML=frame('<h1>두 친구의 자리 바꾸기</h1><div class="grid">'+[x,y].map((z,i)=>'<div>'+pic(z.id,'c'+i)+'<b>'+name(z)+'</b><small>'+memo(z)+'</small><p>'+(i?'방 → 보관함':'보관함 → 방')+'</p><small>골드 생산 '+(i?'정지':'재개')+'</small></div>').join('')+'</div><p>두 친구와 모아 둔 골드는 그대로 남아요.</p>'+title+'<div class="line">'+button('detail','취소')+button('swap','자리 바꾸기','primary')+'</div>')
 }else if(p==='lab'){
 area.innerHTML=frame('<h2>9-3 · 체험 설정</h2><p>장면별로 따로 저장해요. 방과 도감을 보는 동안에만 두 친구의 시간이 흘러요.</p>'+Object.entries(modes).map(([id,t])=>button('mode:'+id,t+(id===mode?' · 현재':''),'full')).join('')+button('reset','현재 장면 처음부터','full')+button('resume','이어 하기','primary full')+'<details><summary>방문별 행동 기록</summary><small>방문 시작 또는 다시 보기부터 경과한 초</small>'+trace()+'</details>')
 }
 area.scrollTop=0;paintScene()
 save()
}

let pointer
area.onpointerdown=e=>{const b=e.target.closest('.star');if(b){pointer=[e.clientX,e.clientY,b];b.setPointerCapture(e.pointerId)}}
area.onpointermove=e=>{if(pointer&&Math.hypot(e.clientX-pointer[0],e.clientY-pointer[1])>12)pointer[2].dataset.stroke='1'}
area.onpointercancel=area.onpointerup=()=>pointer=null
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 const [a,v]=b.dataset.a.split(':'),z=find(+v)
 if(r.page==='wait')return
 if(r.page==='book')r.scroll=el('shelf').scrollTop
 log(r.page+' → '+a+(v?' '+v:''))
 if(['swap','pet','birth','make'].includes(a)||a==='star'&&(z.uid===r.s.selectedUid||b.dataset.stroke))stopScene()
 switch(a){
 case 'pin':r.goalScroll=r.scroll;pub.setCollectionTarget(r.s,goal()===r.book?null:r.book);return draw()
 case 'goal':if(r.book!==goal())r.scroll=r.goalScroll;r.book=goal();return go('book')
 case 'random':r.fromFree=r.page;return go('random')
 case 'backFree':return go(r.fromFree)
 case 'make':{const {group,rarity,essence}=info(r.book);return birth({group,rarity,essence})}

 case 'star':if(z.uid!==r.s.selectedUid&&!b.dataset.stroke){r.s.selectedUid=z.uid;return go('home')}return petStar(z,b.dataset.stroke)
 case 'pet':return petStar(find(r.s.selectedUid),true)
 case 'gold':{const g=pub.collectGold(r.s,r.s.selectedUid);return go('home',g.ok?'골드 +'+g.amount:g.message)}
 case 'birth':return birth()
 case 'claim':{
 const next=structuredClone(r)
 if(!receive(next,Date.now()))return
 next.next=next.time+18000;next.page='received'
 try{localStorage.setItem(key,JSON.stringify(next))}catch{el('warn').textContent='저장할 수 없어 수령을 보류했어요.';return}
 r=next;el('warn').textContent='';draw();greet();return
 }
 case 'visit':if(away(z))return go('home','귀환 보상을 받은 뒤 만날 수 있어요.');r.seen=z.uid;if(z.stored)return go('detail');r.s.selectedUid=z.uid;return go('home')
 case 'wave':{
 const x=find(r.seen)
 r.memory[x.uid]='손을 흔드니 살랑살랑 마주 흔들었어요'
 draw();greet()
 if(!reduced)el('portrait').animate([0,-14,14,-12,12,0].map(a=>({transform:'rotate('+a+'deg)'})),{duration:1200})
 return
 }
 case 'out':r.out=z.uid;return go('confirm')
 case 'swap':if(pub.swapStoredDust(r.s,r.seen,r.out).ok)return go('home','보관함에서 쉬는 친구 · '+name(find(r.out)));return go('box')
 case 'pick':r.book=v;return draw()
 case 'lab':if(r.page!=='lab'){r.back=r.page;go('lab')}return
 case 'resume':return go(r.back)
 case 'mode':if(mode===v)return go(r.back);r.page=r.back;save();location.hash=v;return location.reload()
 case 'reset':if(confirm('현재 장면의 시안 기록만 지울까요?')){r=fresh();draw()}return
 default:go(a)
 }
}
draw();setInterval(clock,1000);setInterval(sceneTick,100)
document.addEventListener('visibilitychange',()=>{
 stamp=Date.now();if(document.hidden){log('창 숨김');return}
 log('다시 보기')
})
