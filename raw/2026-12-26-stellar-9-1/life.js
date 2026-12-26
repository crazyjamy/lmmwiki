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
const modes={'':'자유 체험',new:'새 종',same:'같은 종',before:'보관 직전 · 같은 종'}
const mode=Object.hasOwn(modes,location.hash.slice(1))?location.hash.slice(1):'',key='stellar91.v1.'+mode
const info=id=>pub.DUSTS.find(i=>i.id===id),pic=(id,k)=>svg(catalogue.find(x=>x.id===id),k)
let r,timer
try{r=JSON.parse(localStorage.getItem(key))}catch{}
function fresh(){
 const s=pub.createState()
 if(mode==='before'){pub.mix(s,{},Date.now()-1500,()=>1.5/50);pub.finishMix(s)}
 return {s,page:'home',book:'crumb',scroll:0,seen:0,memory:{},start:Date.now(),events:[]}
}
r??=fresh()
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
 r.memory[d.uid]=stroke?'손끝을 따라 살짝 기울었어요':'톡 건드리니 살짝 뛰어올랐어요'
 go('home',memo(d)+' · ✧ +'+hit.amount)
 const star=el('portrait').querySelector('svg')
 if(!reduced)star.animate(stroke?[{transform:'rotate(0)'},{transform:'rotate(12deg) scale(.93)'},{transform:'rotate(0)'}]:[{transform:'translateY(0)'},{transform:'translateY(-24px)'},{transform:'translateY(0)'}],{duration:620})
 greet()
}
function birth(){
 const n=all().length
 const result=pub.mix(r.s,{},Date.now(),mode&&n<3?()=>((n===1||mode!=='new'?1:2)+.5)/50:Math.random)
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
function draw(){
 clearTimeout(timer)
 const s=r.s,d=find(s.selectedUid),p=r.page,x=find(r.seen),total=count(),cap=pub.roomCapacity(s),focus=info(r.book)
 q('header').innerHTML='<b>✦　'+(mode?modes[mode]:'첫빛 성단')+'</b><small>✧ '+s.sparkles+'　◉ '+s.gold+'</small>'+button('lab','체험 설정')
 q('header button').disabled=p==='wait'
 const normal=['home','book','box','result'].includes(p)
 q('nav').style.display=normal?'flex':'none'
 q('nav').innerHTML=[['home','방 '+room().length+'/'+cap],['book','도감 '+total+'/50'],['box','보관함 '+box().length]].map(([v,t])=>button(v,t,p===v?'on':'')).join('')
 area.className=p==='book'?'book':p==='home'||p==='result'||!normal?'home':''
 const frame=html=>'<div class="sheet">'+html+'</div>'
 const title='<small>도감 '+total+' / 50종　·　친구 '+all().length+'마리</small>'
 if(p==='home'){
 area.innerHTML='<div><h1>'+(all().length===1?'솔라와 첫 인사':'우리의 작은 하늘')+'</h1>'+title+'</div><div class="sky">'+room().map(z=>'<button class="star '+(z===d?'chosen':'')+'" '+(z===d?'id="portrait"':'')+' data-a="star:'+z.uid+'">'+pic(z.id,z.uid)+'<span>'+name(z)+'</span></button>').join('')+'</div><div class="panel" aria-live="polite"><b>'+name(d)+'</b><p>'+(r.note|| (r.memory[d.uid]?memo(d):'“'+info(d.id).quote+'”'))+'</p><small>별을 문지르거나 톡 건드려 보세요.</small><div class="line">'+button('pet','쓰다듬기')+'<button data-a="gold" id="collect"></button></div></div><div>'+button('birth','✦　새 친구 만나기　·　무료','primary full')+'<small>'+(room().length===cap?'방이 차서 다음 친구는 보관함에서 쉬어요.':'작은 빛에서 50종 중 한 친구가 찾아와요.')+'</small></div>'
 clock()
 }else if(p==='wait'){
 area.innerHTML='<h1>✧　빛이 모이고 있어요</h1>';timer=setTimeout(finish,Math.max(0,s.pending.end-Date.now()))
 }else if(p==='result'){
 area.innerHTML=frame('<b>'+(r.isNew?'새로운 종류 발견':'같은 모습의 새 친구')+'</b><div class="portrait">'+pic(x.id,'new')+'</div><h1>'+name(x)+'</h1><p>“'+pub.firstGreeting(info(x.id))+'”</p>'+title+'<h2>'+(x.stored?'보관함에서 쉬고 있어요':'방에 자리를 잡았어요')+'</h2><small>'+(x.stored?'방 두 자리가 찼어요. 보관 중에는 골드 생산이 멈춰요.':'방에서 골드를 모으기 시작했어요.')+'</small>'+button('visit:'+x.uid,name(x)+' 만나기','primary full'))
 }else if(p==='book'){
 const copies=all().filter(z=>z.id===focus.id)
 area.innerHTML='<div class="panel"><b>별 도감　'+total+' / 50종</b><h2>'+focus.name+' · '+copies.length+'마리</h2><small>'+(copies.length?focus.story:pub.recipeHint(focus.id))+'</small>'+button('box','보관함 보기 ›','bare gold')+'<div class="copies">'+copies.map(z=>button('visit:'+z.uid,'#'+z.uid+' · '+(z.stored?'보관함':'방'))).join('')+'</div></div>'+'<div class="grid">'+pub.DUSTS.map((a,i)=>{
 const n=all().filter(z=>z.id===a.id).length
 return button('pick:'+a.id,'<div class="'+(n?'':'dim')+'">'+pic(a.id,'a'+i)+'</div>'+a.name+'<small>'+(n?n+'마리':'조합 단서')+'</small>',a===focus?'mark':'')
 }).join('')+'</div>'
 }else if(p==='box'){
 area.innerHTML='<h1>보관함　'+box().length+' / '+pub.storageCapacity(s)+'</h1>'+title+'<p>쉬는 동안 골드 생산은 멈춰요.<br>모아 둔 골드와 추억은 그대로예요.</p>'+(box().map(z=>row(z,'visit:'+z.uid)).join('')||'<p>아직 쉬는 친구가 없어요.</p>')
 }else if(p==='detail'){
 area.innerHTML=frame('<small>보관함 · 골드 생산 정지</small><div class="portrait" id="portrait">'+pic(x.id,'rest')+'</div><h1>'+name(x)+'</h1><p>'+memo(x)+'</p>'+title+button('wave','손 흔들기','primary full')+button('choose','방으로 데려오기','full')+button('box','그대로 쉬게 하기','bare'))
 }else if(p==='choose'){
 area.innerHTML=frame('<b>'+name(x)+' · 보관함</b><h2>누구와 자리를 바꿀까요?</h2>'+room().map(z=>row(z,'out:'+z.uid)).join('')+button('box','그대로 쉬게 하기','bare'))
 }else if(p==='confirm'){
 const y=find(r.out)
 area.innerHTML=frame('<h1>두 친구의 자리 바꾸기</h1><div class="grid">'+[x,y].map((z,i)=>'<div>'+pic(z.id,'c'+i)+'<b>'+name(z)+'</b><small>'+memo(z)+'</small><p>'+(i?'방 → 보관함':'보관함 → 방')+'</p><small>골드 생산 '+(i?'정지':'재개')+'</small></div>').join('')+'</div><p>두 친구와 모아 둔 골드는 그대로 남아요.</p>'+title+'<div class="line">'+button('detail','취소')+button('swap','자리 바꾸기','primary')+'</div>')
 }else if(p==='lab'){
 area.innerHTML=frame('<h2>9-1 · 체험 설정</h2><p>장면마다 따로 저장해요. 비교 장면은 첫 두 만남을 고정해요.</p>'+Object.entries(modes).map(([id,t])=>button('mode:'+id,t+(id===mode?' · 현재':''),'full')).join('')+button('reset','현재 장면 처음부터','full')+button('resume','이어 하기','primary full')+'<details><summary>이 창의 기록 · 시작 후 경과 초</summary><small>창을 닫은 시간 포함</small>'+r.events.map(e=>e.join('초　')).join('<br>')+'</details>')
 }
 area.scrollTop=p==='book'?r.scroll:0
 save()
}
area.onscroll=()=>{if(r.page==='book'){r.scroll=area.scrollTop;save()}}
let pointer
area.onpointerdown=e=>{const b=e.target.closest('.star');if(b){pointer=[e.clientX,e.clientY,b];b.setPointerCapture(e.pointerId)}}
area.onpointermove=e=>{if(pointer&&Math.hypot(e.clientX-pointer[0],e.clientY-pointer[1])>12)pointer[2].dataset.stroke='1'}
area.onpointercancel=area.onpointerup=()=>pointer=null
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 const [a,v]=b.dataset.a.split(':'),z=find(+v)
 if(r.page==='wait')return
 if(r.page==='book')r.scroll=area.scrollTop
 log(r.page+' → '+a+(v?' '+v:''))
 switch(a){
 case 'star':if(z.uid!==r.s.selectedUid&&!b.dataset.stroke){r.s.selectedUid=z.uid;return go('home')}return petStar(z,b.dataset.stroke)
 case 'pet':return petStar(find(r.s.selectedUid),true)
 case 'gold':{const g=pub.collectGold(r.s,r.s.selectedUid);return go('home',g.ok?'골드 +'+g.amount:g.message)}
 case 'birth':return birth()
 case 'visit':r.seen=z.uid;if(z.stored)return go('detail');r.s.selectedUid=z.uid;return go('home')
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
draw();setInterval(clock,1000)
