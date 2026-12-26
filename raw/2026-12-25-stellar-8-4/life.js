const $=id=>document.getElementById(id),M=lab(pub),key='stellar84.read.v1',book=()=>M.lookup(r.id),prog=()=>M.progress(r,r.id),where=id=>M.where(r,id),star=id=>M.star(r,id)
let r,alarm
const btn=(a,label,css='')=>'<button class="'+css+'" data-a="'+a+'">'+label+'</button>'
const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function save(){try{localStorage.setItem(key,JSON.stringify(r))}catch{$('echo').textContent='이번 화면에서만 유지돼요.'}}
function show(html){
 $('panel').innerHTML=html
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
function draw(){
 clearTimeout(alarm);$('sheet').close();$('flash').hidden=true;$('echo').textContent=''
 const e=book(),p=prog(),q=pub.seoulNeeds(r.s,e,M.day),[title,body,note]=e.episodes[r.n],d=star(r.uid)
 $('titleSky').textContent=e.name
 $('stats').textContent='이야기 별빛 '+p.opened+' / 5　·　'+(q?'서울 별점 '+q.points+' / '+q.total:'먼 하늘')
 $('lines').innerHTML=pub.art(pub.constellationFigure(e.name),q?q.points:p.opened===5?99:0)
 $('face').innerHTML=d&&where(d.uid)==='하늘'?svg(catalogue.find(c=>c.id===d.id),'reader'):''
 $('name').textContent=d&&where(r.uid)==='하늘'?d.nickname+' #'+d.uid+(d.nickname===pub.letters[d.id].ko.name?'':'　·　'+pub.letters[d.id].ko.name)+'　⌄':'혼자 읽는 중　·　친구 찾기'
 $('chapters').textContent=(r.n+1)+'화　목차 ⌄'
 $('headline').textContent=title;$('body').textContent=body
 $('note').innerHTML='<b>루미의 관측 노트</b>'+safe(note)
 $('prev').disabled=r.n===0;$('next').disabled=r.n+1>=p.opened
 $('read').textContent=d&&where(r.uid)==='하늘'?d.nickname+((d.nickname.charCodeAt(d.nickname.length-1)-44032)%28?'과':'와')+' 읽기':'함께 읽을 친구'
 const mark=r.mem.find(m=>m.uid===r.uid)
 if(mark)$('echo').textContent=mark.id===r.id&&mark.n===r.n?'이 편에 책갈피가 있어요.':'책갈피 이동 · '+M.lookup(mark.id).name+' '+(mark.n+1)+'화 → 이 편'
 $('card').disabled=!p.cardReady
 $('return').textContent=r.mode==='library'?'원고 체험':'솔라 귀환'
 $('return').disabled=r.mode!=='library'&&!pub.seoulNeeds(r.s,M.lookup('Ori'),M.day).remaining
 if(r.mode!=='library'&&$('return').disabled)$('return').textContent='관측 완료'
 save()
}
function browse(people){
 show('<h2>'+(people?'함께 읽을 친구':'별자리 서가')+'</h2><input id="search" aria-label="찾기" placeholder="'+(people?'이름이나 #번호':'별자리 이름')+'"><div id="matches"></div><small>'+(people?'함께 읽기를 누를 때만 책갈피가 바뀌어요.':'열려 있는 이야기만 보여요.')+'</small>')
 function match(){
  const query=$('search').value.trim()
  const items=people?[...r.s.dusts,...Object.values(r.s.departedStars).map(x=>x.star)]:pub.editions.filter(e=>M.progress(r,e.id).opened)
  $('matches').innerHTML=items.map(d=>{
   const label=people?d.nickname+' #'+d.uid:d.name
   if(!label.includes(query)&&!(people&&pub.letters[d.id].ko.name.includes(query)))return ''
   return people?btn('who-'+d.uid,svg(catalogue.find(c=>c.id===d.id),'list'+d.uid)+safe(label)+'<small>'+where(d.uid)+'</small>'):btn('book-'+d.id,label+'<small>'+M.progress(r,d.id).opened+'편</small>')
  }).join('')||'<p>일치하는 항목이 없어요.</p>'
  $('matches').scrollTop=0
 }
 $('search').oninput=match;match()
}
function chapters(id){
 const p=M.progress(r,id),e=M.lookup(id),entry=r.s.monthlySky.entries[id]
 show('<h2>'+e.name+'</h2>'+e.episodes.map(([title],i)=>i<p.opened?btn('open-'+id+'-'+i,(i+1)+'화 · '+safe(title)+(entry.read?.includes(i)?'':'　✦')):'<p>'+(i+1)+'화 · 별빛 '+(i+1-p.opened)+'개 더 필요</p>').join('')+'<p>✦ 아직 펼치지 않은 이야기</p>')
}
function reaction(m){
 if(m.id==='Ori'&&m.n===0&&m.uid<=3)return ['','단추 자리를 꾹 눌렀어요.','세 단추를 따라 빛을 굴렸어요.','구름 외투에 단추 세 개를 달았어요.'][m.uid]
 return ['별빛을 천천히 따라갔어요.','작은 빛을 톡 건드렸어요.','한참 동안 하늘을 바라봤어요.'][pub.DUSTS.findIndex(c=>c.id===m.type)%3]
}
function share(){
 if(!M.share(r))return browse(true)
 draw()
 const m=r.mem[0]
 $('echo').textContent=m.name+' · '+reaction(m)
 if(m.id==='Ori'&&m.n===0)$('flash').hidden=false
 alarm=setTimeout(()=>{$('flash').hidden=true},2700)
 const gaze=$('face').querySelector('.pet-gaze')
 if(!gaze||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(gaze,base,3),start=performance.now()
 function tick(t){
  if(!gaze.isConnected)return
  if(t-start>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[m.uid===1?1:0][m.uid===3?'calm':'happy'],base,Math.max(0,t-start)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function history(){
 show('<h2>함께한 책갈피</h2><p>친구마다 마지막으로 함께 읽은 한 편을 남겨요. 새 편을 함께 읽으면 바뀌어요.</p>'+r.mem.map(m=>btn('memory-'+m.uid,m.name+' #'+m.uid+' · '+where(m.uid)+'<small>'+M.lookup(m.id).name+' · '+(m.n+1)+'화</small>')).join('')+(r.mem.length?'':'<p>본문에서 함께 읽을 수 있어요.</p>')+btn('manage','달이의 자리 바꾸기'))
}
function manage(){
 const loc=where(3)
 show('<h2>달이 #3 · '+loc+'</h2>'+(loc==='하늘'?btn('change-store','보관함에서 쉬기')+(r.mode==='farewell'?btn('change-depart','별자리로 배웅하기'):btn('confirm','밤이에게 합치기 미리 보기')):loc==='보관함'?btn('change-take','하늘로 꺼내기'):loc==='별자리'?btn('change-invite','달이 다시 초대하기'):'<p>합친 뒤에는 달이를 따로 만날 수 없어요. 남겨 둔 책갈피만 펼칠 수 있어요.</p>')+btn('history','책갈피로 돌아가기'))
}
function config(){
 show('<h2>어느 하늘을 읽을까요?</h2><p>설정을 바꾸면 이 체험의 책갈피와 진행만 초기화해요.</p>'+btn('mode-small','세 친구 · 보관과 합치기')+btn('mode-farewell','관측을 마친 달이 · 배웅과 초대')+btn('mode-library','원고 체험 · 88종과 친구 50마리')+'<p>기준일 2026.12.25 · 서울<br>원고 체험에서는 모든 본문이 열려 있어요. 실제 관측과 원정 시간은 생략해요.</p>')
}
function openAt(id,n){if(M.open(r,id,n))draw()}
function act(a){
 const [cmd,k,i]=a.split('-')
 if(cmd==='mode'){r=M.fresh(k);draw()}
 if(cmd==='open')openAt(k,+i)
 if(cmd==='book')chapters(k)
 if(cmd==='who'){
  if(where(+k)!=='하늘')return manage()
  r.uid=+k;draw()
 }
 if(cmd==='memory'){
  const m=r.mem.find(x=>x.uid===+k)
  show('<h2>'+m.name+' #'+m.uid+' · '+where(m.uid)+'</h2><strong>'+M.lookup(m.id).episodes[m.n][0]+'</strong><p>'+reaction(m)+'</p>'+btn('recall-'+k,where(+k)==='하늘'?'그 친구 옆에서 펼치기':'혼자 펼치기')+(+k===3?btn('manage','달이의 자리 보기'):'')+btn('history','책갈피 목록'))
 }
 if(cmd==='recall'){
  const m=r.mem.find(x=>x.uid===+k)
  r.uid=where(+k)==='하늘'?+k:0
  openAt(m.id,m.n)
 }
 if(cmd==='history')history()
 if(cmd==='manage')manage()
 if(cmd==='confirm')show('<h2>밤이 #2가 남아요</h2><p>달이 #3은 따로 만날 수 없어요. 달이의 책갈피는 지난 기록으로 남고 밤이에게 넘어가지 않아요.</p>'+btn('manage','취소')+btn('change-merge','체험에서 합치기'))
 if(cmd==='change'&&M.change(r,k)){
  if(where(r.uid)!=='하늘')r.uid=0
  draw();history()
 }
 if(cmd==='credit'&&M.gain(r)){
  draw()
  const q=pub.seoulNeeds(r.s,M.lookup('Ori'),M.day)
  show('<h2>솔라가 돌아왔어요</h2><p>'+(q.points===5?'5화와 완성 엽서가 열렸어요. ':'엽서는 이미 간직하고 있어요. ')+'서울 별점 '+q.points+' / '+q.total+'</p>'+btn('post','솔라의 엽서')+btn('open-Ori-4','5화 펼치기'))
 }
 if(cmd==='post'&&prog().cardReady){
  r.s.monthlySky.entries[r.id].cardSeen=true;save()
  show('<div class="card"><h2>'+book().title+'</h2><p>'+book().letter+'</p><strong>'+safe(prog().sender)+' 보냄</strong></div><p>완성 엽서 · '+book().name+'</p>')
 }
}
$('config').onclick=config;$('history').onclick=history
$('library').onclick=()=>browse(false);$('name').onclick=$('pick').onclick=()=>browse(true)
$('prev').onclick=()=>openAt(r.id,r.n-1);$('next').onclick=()=>openAt(r.id,r.n+1)
$('chapters').onclick=()=>chapters(r.id);$('read').onclick=share;$('card').onclick=()=>act('post')
$('return').onclick=()=>r.mode==='library'?config():show('<h2>솔라의 서울 원정</h2><p>오리온자리 · 2026.12.25<br>원정 시간을 건너뛰고 귀환 수령만 체험해요. 독서 상대는 바뀌지 않아요.</p>'+btn('credit','관측 결과 받기','main'))
$('back').onclick=()=>$('sheet').close()
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)})
try{r=JSON.parse(localStorage.getItem(key));if(r)r.s=pub.restore(JSON.stringify(r.s))}catch{r=null}
if(!r)r=M.fresh('small')
draw()
