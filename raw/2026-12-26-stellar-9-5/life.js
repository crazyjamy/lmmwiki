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
const modes={'':'같은 종 만나기 · 로제타 고정',random:'자유 만남 · 공개판 확률',full:'방과 보관함 만석'}
const mode=Object.hasOwn(modes,location.hash.slice(1))?location.hash.slice(1):'',key='stellar95.v1.'+mode
const types=pub.DUSTS
function fresh(now=Date.now()){
 const t=now-160000,s=pub.createState(t)
 s.roomLevel=3
 for(let i=1;i<(mode==='full'?76:49);i++){
  const id=i%49
  if(!pub.mix(s,{},t+2000*i,()=>(id+.5)/50).ok)throw Error('예시 탄생 실패')
  pub.finishMix(s,t+2000*i+1500)
 }
 s.dusts[2].xp=4
 s.dusts[2].readStories=[0]
 s.selectedUid=3
 pub.setCollectionTarget(s,'rainbow')
 return {s:pub.restore(JSON.stringify(s),now),page:'home',book:'rainbow',scroll:99999,seen:3,start:now,events:[],memory:{1:'가장 먼저 만난 친구',3:'손끝을 따라 살짝 기울었어요'},last:0,album:null}
}
let r,timer
try{r=JSON.parse(localStorage.getItem(key))}catch{}
r??=fresh()
if(r.s.pending)r.page='wait'
const all=()=>r.s.dusts,find=u=>all().find(x=>x.uid===u),room=()=>all().filter(x=>!x.stored),box=()=>all().filter(x=>x.stored)
const count=()=>r.s.collectionBook.discovered.length,grown=()=>types.filter(d=>pub.completedSpecies(r.s,d.id)).length
const name=d=>info(d.id).name+' #'+d.uid,locationOf=d=>d.stored?'보관함':'방'
const memo=d=>r.memory[d.uid]||d.uid+'번째로 만난 친구'
const copies=id=>all().filter(d=>d.id===id)
const button=(a,t,c='')=>'<button data-a="'+a+'" class="'+c+'">'+t+'</button>'
const row=(d,a='visit:'+d.uid)=>button(a,pic(d.id,'r'+d.uid)+'<div><b>'+name(d)+'</b><small>'+locationOf(d)+' · Lv.'+pub.level(d.xp)+'<br>'+memo(d)+'</small></div>›','row')
function save(run=r){
 try{localStorage.setItem(key,JSON.stringify(run));el('warn').textContent='';return true}
 catch{el('warn').textContent='저장할 수 없어요. 브라우저 저장 공간을 확인해 주세요.';return false}
}
function commit(next){
 if(!save(next))return false
 r=next;draw();return true
}
function go(page,note=''){r.page=page;r.note=note;draw()}
function birth(recipe={}){
 const n=structuredClone(r),pool=pub.remainingSpecies(n.s),fixed=mode===''&&!Object.keys(recipe).length
 const rand=fixed?()=>(pool.findIndex(d=>d.id==='pink')+.5)/pool.length:Math.random
 const hit=pub.mix(n.s,recipe,Date.now(),rand)
 if(!hit.ok)return go('blocked',hit.message)
 n.page='wait';n.note='';commit(n)
}
function finish(){
 const n=structuredClone(r),prev=count(),hit=pub.finishMix(n.s)
 if(!hit)return draw()
 const d=hit.dust
 n.seen=n.last=d.uid;n.found=n.s.collectionBook.discovered.length>prev
 n.finale=n.found&&prev===49
 if(n.finale)n.album={id:d.id,uid:d.uid,at:Date.now(),friends:n.s.dusts.length}
 n.page='result';n.events.push('만남 · '+name(d)+' · '+locationOf(d))
 if(commit(n))greet()
 else el('waiting').innerHTML=button('retry','다시 저장')
}
function stats(){
 return '<div class="stats"><div>도감 발견<b>'+count()+' / 50종</b></div><div>보유 친구<b>'+all().length+'마리</b></div><div>성장 완료<b>'+grown()+'종</b></div></div>'
}
function orbit(d){
 const stars=types.map((a,i)=>{
  const t=(i+1)*Math.PI/25,dist=45+2*Math.cos(5*t)
  return '<i style="left:'+(50+dist*Math.sin(t))+'%;top:'+(50-dist*Math.cos(t))+'%;--delay:'+(i*16)+'ms;--c:'+a.color+'" class="'+(pub.knownDust(r.s,a.id)?'lit':'blank')+'"></i>'
 }).join('')
 return '<div class="orbit">'+stars+'<div id="portrait">'+pic(d.id,'orb')+'</div></div>'
}
function firstPage(d){
 const more=pub.mergeCandidates(r.s,d.uid),a=r.album
 const goal=a?button('album','✦　50종을 만난 날　›','primary full'):button('goal','✦　프리즘성 조합 보기　›','primary full')
 return '<div class="heading"><small>첫빛 성단　·　은하계 Lv.3</small><h1>'+(a?'모든 별을 만난 하늘':'마지막 한 칸')+'</h1>'+stats()+'</div>'+
 '<div class="sky"><button class="star chosen" id="portrait" data-a="pet">'+pic(d.id,'front')+'<span>'+name(d)+' · Lv.'+pub.level(d.xp)+'</span></button></div>'+
 '<div class="panel"><p aria-live="polite">'+(r.note||memo(d))+'</p><div class="line">'+(more.length?button('pairs','같은 종 보기','gold'):button('room','방의 친구들'))+button('pet','쓰다듬기')+'</div>'+
 '</div><div>'+goal+button('random','무료로 만나기','bare full')+'</div>'
}
function result(d){
 return '<div class="celebrate '+(r.finale?'first50':'')+'"><b>'+(r.finale?'✦　도감 50종 발견　✦':r.found?'새로운 종류 발견':'같은 모습의 새 친구')+'</b>'+orbit(d)+
 '<h1>'+name(d)+'</h1><b>'+(d.stored?'보관함에서 쉬고 있어요':'방에 자리를 잡았어요')+'</b><p>“'+pub.firstGreeting(info(d.id))+'”</p>'+stats()+
 '<small>'+(r.finale?'마지막 칸에 불이 켜졌어요. 이 친구의 성장은 이제 시작이에요.':r.found?'도감에 한 칸 더 채웠어요.':'도감은 그대로예요. '+info(d.id).name+' 친구는 '+copies(d.id).length+'마리예요.')+'</small>'+
 button('visit:'+d.uid,name(d)+' 만나기','primary full')+'</div>'
}
function album(){
 const a=r.album,d=find(a.uid)
 return '<div class="celebrate"><b>✦　50종을 처음 만난 날　✦</b><small>'+new Date(a.at+32400000).toISOString().slice(0,10).replaceAll('-','.')+'</small>'+orbit(a)+'<h1>'+info(a.id).name+' #'+a.uid+'</h1><p>이 친구가 오면서 마지막 칸이 채워졌어요.</p><small>그날 모인 친구 '+a.friends+'마리 · 지금 '+all().length+'마리</small>'+
 (d?button('visit:'+d.uid,locationOf(d)+'에서 다시 만나기','primary full'):'<p>합치기 전의 모습이에요. 따로 만날 수는 없어요.</p>')+button('book','도감 펼치기','full')+'</div>'
}
function ingredients(d){
 const tables={group:pub.GROUPS,rarity:pub.RARITIES,essence:pub.ESSENCES}
 const needs=pub.materialNeeds(r.s,d.id)
 return '<b>재료로 만나기</b><h1>'+d.name+'</h1><p>'+pub.recipeHint(d.id)+'</p><small>필요한 수량 / 가진 수량</small>'+needs.map(x=>'<div class="cost"><span>'+tables[x.key].find(z=>z.id===x.id).name+'</span><b>'+x.need+' / '+x.have+'</b></div>').join('')+
 (needs.some(x=>x.missing)?'<p>재료가 더 필요해요.</p>':button('make','재료를 써서 만나기','primary full'))+button('book','도감으로','full')
}
function shelf(focus){
 const id=focus.id,list=copies(id),s=r.s
 return '<div class="ledger"><div class="top"><b>도감 발견 '+count()+' / 50종</b>'+button('random','무료 만남','bare gold')+'</div><h2>'+focus.name+(list.length?' · '+list.length+'마리':'')+'</h2><small>'+(list.length?focus.story:pub.recipeHint(id))+'</small>'+
 '<div class="copies">'+list.map(d=>button('visit:'+d.uid,'#'+d.uid+' · '+locationOf(d))).join('')+button('recipe','재료 보기','gold')+'</div></div>'+
 '<div id="shelf"><div class="grid">'+types.map((a,i)=>{
 const known=pub.knownDust(s,a.id)
 return button('pick:'+a.id,'<div class="'+(known?'':'dim')+'">'+pic(a.id,'a'+i)+'</div>'+a.name+'<small>'+(known?copies(a.id).length+'마리':'✧ 조합 단서')+'</small>',a===focus?'mark':'')
 }).join('')+'</div></div>'
}
function pairPage(d){
 const list=pub.mergeCandidates(r.s,d.uid)
 return '<h2>함께 지내는 '+info(d.id).name+'</h2><p>합치지 않아도 둘 다 계속 만날 수 있어요.</p>'+row(d)+list.map(z=>row(z)).join('')+button('home','모두 그대로 두기','primary full')+button('room','방의 친구들','bare full')+
 list.map(z=>button('preview:'+z.uid,'#'+d.uid+'와 #'+z.uid+' 합치기 미리 보기','full')).join('')
}
function preview(){
 const a=find(r.keep),b=find(r.other)
 const test=structuredClone(r.s),res=pub.mergeDust(test,a.uid,b.uid)
 if(!res.ok)return '<p>'+res.message+'</p>'+button('home','돌아가기')
 return '<h1>어느 친구를 남길까요?</h1><div class="grid">'+[a,b].map((z,i)=>'<div>'+pic(z.id,'m'+i)+'<b>'+name(z)+'</b><small>Lv.'+pub.level(z.xp)+' · '+(i?'합쳐질 친구':'남을 친구')+'</small><p>'+memo(z)+'</p></div>').join('')+'</div>'+
 button('reverse','남을 친구 바꾸기 ⇄','bare gold')+'<p>'+name(a)+' → Lv.'+pub.level(res.dust.xp)+'</p><p class="loss">'+name(b)+'은 합친 뒤 따로 만날 수 없어요.</p><small>보유 '+all().length+' → '+test.dusts.length+'마리 · 도감 '+count()+'종 유지</small>'+
 button('cancel','취소하고 둘 다 두기','primary full')+button('merge','#'+a.uid+' 남기고 합치기','full')
}
function draw(){
 clearTimeout(timer)
 const s=r.s,d=find(s.selectedUid),p=r.page,x=find(r.seen)
 q('header').innerHTML=button('home','✦　별이 머무는 곳','gold')+'<small>✧ '+s.sparkles+'　◉ '+s.gold+'</small>'+button('lab','체험 설정')
 q('header').querySelectorAll('button').forEach(b=>b.disabled=p==='wait')
 const normal=['home','book','box','result','room','album'].includes(p)
 q('nav').style.display=normal?'flex':'none'
 q('nav').innerHTML=[['home','방 '+room().length+'/'+pub.roomCapacity(s)],['book','도감 '+count()+'/50'],['box','보관함 '+box().length]].map(([v,t])=>button(v,t,p===v?'on':'')).join('')
 area.className=p==='book'?'book':p==='home'||!normal||['result','album'].includes(p)?'home':''
 const frame=html=>'<div class="sheet">'+html+'</div>'
 let h=''
 switch(p){
 case 'home':h=firstPage(d);break
 case 'room':h='<h1>방의 친구들</h1>'+stats()+room().map(z=>row(z)).join('');break
 case 'wait':h='<h1 id="waiting">✧　빛이 모이고 있어요</h1>';timer=setTimeout(finish,Math.max(0,s.pending.end-Date.now()));break
 case 'result':h=result(x);break
 case 'album':h=album();break
 case 'book':h=shelf(info(r.book));break
 case 'recipe':h=frame(ingredients(info(r.book)));break
 case 'random':h=frame('<b>무료 만남</b><h1>누가 찾아올까요?</h1><p>성장을 마치지 않은 '+pub.remainingSpecies(s).length+'종 중 한 친구를 만나요.</p><small>'+(mode===''?'비교를 위해 이 장면에서는 로제타가 찾아와요. 체험 설정에서 자유 만남을 고를 수 있어요.':'도감 목표는 확률에 영향을 주지 않아요.')+'</small>'+button('birth','무료로 만나기','primary full')+button('backFree','돌아가기','full'));break
 case 'box':h='<h1>보관함　'+box().length+' / '+pub.storageCapacity(s)+'</h1><small>최근에 만난 순서 · 보관 중 골드 생산 정지</small>'+box().reverse().map(z=>row(z)).join('');break
 case 'detail':h=frame('<small>보관함 · 골드 생산 정지</small><div class="portrait" id="portrait">'+pic(x.id,'rest')+'</div><h1>'+name(x)+'</h1><p>'+memo(x)+'</p>'+stats()+button('wave','손 흔들기','primary full')+button('choose','방으로 데려오기','full')+button('box','그대로 쉬게 하기','bare'));break
 case 'choose':h=frame('<b>'+name(x)+' · 보관함</b><h2>누구와 자리를 바꿀까요?</h2>'+room().map(z=>row(z,'out:'+z.uid)).join('')+button('detail','그대로 두기','bare'));break
 case 'confirm':h=frame('<h1>두 친구의 자리 바꾸기</h1><div class="grid">'+[x,find(r.out)].map((z,i)=>'<div>'+pic(z.id,'c'+i)+'<b>'+name(z)+'</b><small>'+memo(z)+'</small><p>'+(i?'방 → 보관함':'보관함 → 방')+'</p><small>골드 생산 '+(i?'정지':'재개')+'</small></div>').join('')+'</div><p>두 친구와 모아 둔 골드는 그대로 남아요.</p><div class="line">'+button('detail','취소')+button('swap','자리 바꾸기','primary')+'</div>');break
 case 'pairs':h=frame(pairPage(d));break
 case 'preview':h=frame(preview());break
 case 'blocked':h=frame('<p>'+r.note+'</p>'+button('home','방으로','full'));break
 case 'lab':h=frame('<h2>9-5 · 체험 설정</h2><p>비교 장면은 49종에서 시작해요. 무료 만남과 조합을 같은 조건에서 비교하려면 현재 장면을 처음부터 열어 보세요.</p>'+Object.entries(modes).map(([id,t])=>button('mode:'+id,t+(id===mode?' · 현재':''),'full')).join('')+button('reset','현재 장면 처음부터','full')+button('resume','이어 하기','primary full')+'<details><summary>행동 기록</summary>'+r.events.join('<br>')+'</details>');break
 }
 area.innerHTML=h;area.scrollTop=0
 if(p==='book'){const grid=el('shelf');grid.scrollTop=r.scroll;grid.onscroll=()=>{if(grid.isConnected){r.scroll=grid.scrollTop;save()}}}
 save()
}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 const [a,v]=b.dataset.a.split(':'),z=find(+v),s=r.s
 if(r.page==='wait'&&a!=='retry')return
 if(r.page==='book')r.scroll=el('shelf').scrollTop
 r.events.push(Math.round((Date.now()-r.start)/1000)+'초 · '+r.page+' → '+a+(v?' '+v:''))
 switch(a){
 case 'retry':return finish()
 case 'goal':r.book='rainbow';r.scroll=99999;return go('recipe')
 case 'random':r.fromFree=r.page;return go('random')
 case 'backFree':return go(r.fromFree)
 case 'make':{const {group,rarity,essence}=info(r.book);return birth({group,rarity,essence})}
 case 'birth':return birth()
 case 'visit':r.seen=z.uid;if(z.stored)return go('detail');s.selectedUid=z.uid;return go('home')
 case 'wave':r.memory[r.seen]='손을 흔드니 마주 흔들었어요';draw();greet();return
 case 'pet':{
 const hit=pub.pet(s)
 if(!hit.ok)return go('home',hit.message)
 r.memory[s.selectedUid]='살짝 기대어 눈을 감았어요'
 go('home',memo(find(s.selectedUid))+' · ✧ +'+hit.amount);greet();return
 }
 case 'out':r.out=z.uid;return go('confirm')
 case 'swap':{
 const next=structuredClone(r)
 if(pub.swapStoredDust(next.s,r.seen,r.out).ok){next.page='home';next.note='';commit(next)}return
 }
 case 'preview':r.keep=s.selectedUid;r.other=z.uid;return go('preview')
 case 'reverse':[r.keep,r.other]=[r.other,r.keep];return draw()
 case 'cancel':return go('home','두 친구가 그대로 함께 있어요.')
 case 'merge':{
 const next=structuredClone(r),m=pub.mergeDust(next.s,r.keep,r.other)
 if(!m.ok)return go('blocked',m.message)
 next.seen=r.keep;next.page='home';next.note=name(m.dust)+' · Lv.'+pub.level(m.dust.xp)+(m.gold?' · 골드 +'+m.gold:'')
 delete next.memory[r.other];commit(next);return
 }
 case 'pick':r.book=v;return draw()
 case 'lab':if(r.page!=='lab'){r.back=r.page;go('lab')}return
 case 'resume':return go(r.back)
 case 'mode':if(mode===v)return go(r.back);r.page=r.back;save();location.hash=v;return location.reload()
 case 'reset':if(confirm('현재 장면의 시안 기록만 지울까요?')){r=fresh();draw()}return
 default:go(a)
 }
}
draw()
