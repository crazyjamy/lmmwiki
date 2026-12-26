const $=id=>document.getElementById(id),M=lab(pub),key='stellar86.return.v1'
let r
const kind={legacy:'이전 모험',random:'랜덤 탐험',chosen:'재료 지정',seoul:'서울 원정'}
const btn=(id,title,style='')=>'<button data-act="'+id+'" class="'+style+'">'+title+'</button>'
const time=t=>new Date(t+32400000).toISOString().slice(5,19).replace('T',' ')
const artOf=(id,k)=>svg(catalogue.find(x=>x.id===id),k)
const loot=e=>e.loot.map(x=>(x.label||({group:pub.GROUPS,rarity:pub.RARITIES,essence:pub.ESSENCES}[x.key].find(c=>c.id===x.id).name))+' '+x.amount).join(' · ')
const queue=()=>[r.s.starTrips.trip,...r.s.adventures].filter(Boolean)
function save(){
 try{localStorage.setItem(key,JSON.stringify(r))}catch{$('status').textContent='이번 화면에서만 유지돼요.'}
}
function show(h){
 $('panel').innerHTML=h
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
function greet(){
 const g=$('hero').querySelector('.pet-gaze')
 if(!g||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(g,base,3),start=performance.now()
 function tick(t){
  if(!g.isConnected)return
  if(t-start>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[0][r.focus===2?'happy':'calm'],base,Math.max(0,t-start)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function select(id){
 r.focus=id;r.result=false;draw()
}
function draw(){
 $('sheet').close()
 const q=queue(),job=q.find(x=>x.uid===r.focus),d=M.by(r,r.focus)
 const e=r.result?r.log[0]:null,ready=job&&job.end<=r.now
 $('timeLabel').textContent=time(r.now)+' 한국 시간　·　받을 귀환 '+pub.pendingReturns(r.s,r.now)
 $('id').textContent=d.nickname+' #'+d.uid+'　·　'+pub.letters[d.id].ko.name
 $('hero').innerHTML=artOf(d.id,'hero')
 $('status').textContent=e?'다시 만나 반가워요.':job?(ready?'하늘에 돌아와 기다리고 있어요.':'여행 중이에요.'):'오늘의 여행을 골라 보세요.'
 $('album').textContent='모험 엽서 '+r.s.life.postcards.length
 $('history').textContent='귀환 기록 '+r.log.length
 let h=''
 if(e){
  h='<h1>'+e.destination+'에서 가져왔어요</h1><p>'+loot(e)+'</p><small>'+[e.card?'새 모험 엽서 한 장':e.kind==='random'?'모험 엽서 '+r.s.life.postcards.length+'장 간직 중':'',e.sky?e.sky+' 이야기 열림':''].filter(Boolean).join(' · ')+'</small>'
  if(e.echo){
   const voice=e.echo.body.match(/“[^”]+”/)?.[0]
   if(voice)h+='<p class="voice">'+e.name+'　'+voice+'</p>'
   h+=btn('echo','후일담 펼치기')
  }
  if(e.card)h+=btn('album','새 엽서와 다른 별의 글 보기')
  h+=q.length?btn('switch-'+q[0].uid,'남은 친구 · '+M.by(r,q[0].uid).nickname+' 보기','main'):btn('send','다음 탐험 고르기')
 }else if(job){
  const current=job===r.s.starTrips.trip
  const label=!current?'태양풍 항로 · 이전 모험':job.seoulObservation?'오리온자리 · 서울 원정':job.chosen?'작은 소행성 · 재료 지정':'작은 소행성 · 랜덤 탐험'
  h='<h1>'+label+'</h1><p>'+(ready?(q.length>1?'한 친구씩 반겨요. 다른 친구의 보상은 기다려요.':'보상을 받으면 수첩에 이번 여행이 남아요.'):'남은 시간 '+Math.ceil((job.end-r.now)/1000)+'초 · 체험 시간을 이동할 수 있어요.')+'</p>'
  h+=ready?btn('receive',d.nickname+'의 보상 받기','main'):btn('wait','귀환까지 시간 이동','main')
  if(q.length>1){const other=q.find(x=>x!==job);h+=btn('switch-'+other.uid,M.by(r,other.uid).nickname+' #'+other.uid+' 먼저 보기')}
  if(ready&&M.day(r.now)===M.day(M.t))h+=btn('midnight','30초 뒤 · 자정 넘기기','plain')
 }else h=btn('send','탐험 고르기')
 $('dock').innerHTML=h;save()
}
function paper(c,i){
 const owner=r.authors[c.id]
 return '<div class="paper">'+artOf(c.dustId,'stamp'+i)+'<b>'+c.title+'</b><p>'+c.text+'</p><small>'+pub.letters[c.dustId].ko.name+' · '+(owner?'첫 수령 · '+owner.name+' #'+owner.uid:'이전 엽서 · 보낸 친구 미확인')+'</small></div>'
}
function album(route='window'){
 const cards=r.s.life.postcards.filter(x=>x.route===route)
 show('<h2>모험 엽서</h2><div id="tabs">'+pub.QUESTS.map(x=>btn('route-'+x.id,x.name,x.id===route?'main':'')).join('')+'</div>'+(cards.map(paper).join('')||'<p>이 항로에서 모은 엽서가 없어요.</p>')+'<small>같은 종은 항로마다 한 장을 간직해요.</small>')
}
function log(){
 show('<h2>최근 귀환</h2><small>수령할 때의 이름과 보상 · 최근 30건</small>'+r.log.map((e,i)=>btn('entry-'+i,e.name+' #'+e.uid+' · '+e.destination+'<small>'+time(e.at)+' · '+kind[e.kind]+'</small>')).join('')+(r.log.length?'':'<p>아직 받은 여행 기록이 없어요.</p>'))
}
function detail(e){
 const card=r.s.life.postcards.find(c=>c.id===e.card)
 show('<h2>'+e.name+'의 귀환 · #'+e.uid+'</h2><small>'+time(e.at)+' · '+kind[e.kind]+'</small><p><strong>'+e.destination+'</strong><br>'+e.result+'<br>'+loot(e)+'</p>'+(e.sky?'<p>열린 별자리 이야기 · '+e.sky+'</p>':'')+(e.echo?'<p><strong>따로 간직한 후일담</strong><br>'+e.echo.title+'<br>'+e.echo.body+'</p>':'')+(card?paper(card,'entry'):'<small>이번에 새로 받은 모험 엽서는 없어요.</small>')+btn('history','전체 귀환 기록'))
}
function sky(){
 const rows=pub.editions.filter(x=>pub.status(r.s,x,M.day(r.now)).opened)
 show('<h2>별자리 이야기</h2>'+rows.map(c=>{
  const p=pub.status(r.s,c,M.day(r.now))
  return '<p><strong>'+c.name+' · '+p.opened+' / 5편</strong></p>'+(p.cardReady?'<div class="paper"><b>'+c.title+'</b><p>'+c.letter+'</p><small>'+p.sender+' 보냄</small></div>':'')
 }).join('')+'<small>이야기 다섯 편이 열리면 별자리 엽서가 와요. 모험 엽서와 성장 완료 엽서는 따로 보관해요.</small>')
}
function act(id){
 const [a,v]=id.split('-')
 if(a==='mode'){r=M.fresh(v);select(3)}
 if(a==='switch')select(+v)
 if(a==='midnight'){r.now+=30000;draw()}
 if(a==='wait'){r.now=queue()[0].end;draw()}
 if(a==='receive'){
  if(!M.collect(r,r.focus))return
  r.result=true;draw();greet()
 }
 if(a==='entry')detail(r.log[+v])
 if(a==='history')log()
 if(a==='echo')detail(r.log[0])
 if(a==='route')album(v)
 if(a==='album')album()
 if(a==='send')show('<h2>다음 여행</h2><p>작은 소행성으로 떠나요. 이 체험은 결과를 비교하기 위해 랜덤 탐험의 엽서 추첨을 미당첨으로 고정했어요.</p>'+[2,3].map(i=>btn('random-'+i,M.by(r,i).nickname+' · 랜덤 탐험')).join('')+btn('chosen-3','달이 · 재료 지정 탐험')+'<small>지정 탐험은 모험 엽서와 별자리 별빛을 주지 않아요.</small>')
 if(['random','chosen'].includes(a)&&M.send(r,+v,a))select(+v)
}
$('settings').onclick=()=>show('<h2>어떤 귀환을 볼까요?</h2><p>한국 시간 12월 25일 밤 11시 59분 40초로 돌아가요. 이 체험의 기록만 초기화해요.</p>'+btn('mode-pair','밤이 다음에 달이 · 새 엽서 없음')+btn('mode-mixed','이전 모험이 남은 저장 · 두 귀환')+btn('mode-seoul','서울 원정 · 마지막 별빛')+'<small>난수와 시간을 고정한 비교 예시예요.</small>')
$('album').onclick=()=>album();$('history').onclick=log;$('sky').onclick=sky
$('hero').onclick=()=>{if(!queue().some(x=>x.uid===r.focus)){draw();greet()}}
$('back').onclick=()=>$('sheet').close()
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act)})
try{r=JSON.parse(localStorage.getItem(key));if(r)r.s=pub.restore(JSON.stringify(r.s),r.now)}catch{r=null}
if(!r){r=M.fresh();r.focus=3}
draw()
