const $=id=>document.getElementById(id),M=lab(pub),key='stellar85.visit.v1',target=M.target
let r
const btn=(a,label,css='')=>'<button data-a="'+a+'" class="'+css+'">'+label+'</button>'
const clock=()=>new Date(r.now+32400000).toISOString().slice(11,19)
const known=()=>pub.knownDust(r.s,target.id)
const ready=()=>[...pub.lifeScene(r.s).values()].map(({d})=>({d,w:pub.smallWish(r.s,d,r.now)}))
const thanks=()=>ready().filter(x=>x.w.ready&&!x.w.done)
const waiting=()=>Number(!!r.s.starTrips.trip)+r.s.adventures.filter(x=>x.end<=r.now).length
function show(h){
 $('panel').innerHTML=h
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
function smile(b){
 const g=b.querySelector('.pet-gaze')
 if(!g||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(g,base,3),start=performance.now()
 function tick(t){
  if(!g.isConnected)return
  if(t-start>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[b.dataset.id==='1'?1:0][b.dataset.id==='3'?'calm':'happy'],base,Math.max(0,t-start)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function focus(){
 if(r.auto&&M.goals(r)[0].action==='return')return 'trip'
 return r.auto?'clue':r.focus
}
function draw(msg=''){
 $('sheet').close()
 const s=r.s,a=s.adventures[0],q=pub.bundleQuote(s,target,r.now),f=focus()
 $('money').textContent='✦ 반짝이 '+s.sparkles+'　·　'+s.collectionBook.discovered.length+'종'
 $('stamp').textContent=clock()
 $('field').innerHTML=''
 for(const {d} of ready()){
  const b=document.createElement('button'),[x,y]=[[20,65],[46,62],[76,s.roomPositions.dust[3].x===68?22:68],[82,71],[28,19]][d.uid-1]
  b.className='actor';b.dataset.id=d.uid;b.style.left=x+'%';b.style.top=(d.uid===4&&s.roomPositions.dust[3].x!==68?21:y)+'%'
  b.setAttribute('aria-label',d.nickname||'백색왜성')
  b.innerHTML=svg(catalogue.find(c=>c.id===d.id),d.uid)+'<b>'+(d.nickname||'백색왜성')+'</b>'
  b.onclick=()=>{draw(d.nickname?d.nickname+' · '+pub.smallWish(s,d,r.now).text:'백색왜성과 처음 인사했어요.');smile(document.querySelector('[data-id="'+d.uid+'"]'))}
  $('field').append(b)
 }
 $('status').textContent=msg||'별을 누르면 지금 마음을 들려줘요.'
 let title,copy,cta,action=f
 if(f==='trip'){
  title='별이 돌아왔어요';copy='귀환 보상은 나중에 받아도 남아요. 받을 친구를 직접 골라요.';cta='귀환 보상 보기'
 }else if(f==='sky'){
  title=s.firstSkyGoal?'여우자리 첫 완성':'여우자리를 완성했어요'
  copy=s.firstSkyGoal?'별빛 4 / 5 · 서울 별점 4 / 5. 로제타가 마지막 관측을 마치고 돌아왔어요.':'로제타가 보낸 엽서를 다시 펼칠 수 있어요. 이야기는 천천히 읽어도 돼요.'
  cta=s.firstSkyGoal?'로제타 만나기':'완성 엽서 보기'
 }else if(f==='rest'){
  title='잠시 별 구경';copy='오늘은 이대로 쉬어도 좋아요. 선택해 둔 별 단서와 관측 기록은 그대로예요.';cta='두 친구 살펴보기'
 }else{
  title=known()?'백색왜성과 첫 만남':'백색왜성의 단서'
  copy=known()?'직접 고른 별을 만났어요. 다음에 무엇을 할지는 천천히 정해요.':s.pending?'별빛이 모이고 있어요.':a?(a.end<=r.now?'솔라가 돌아왔어요. 위성 온실에서 가져온 혜성 얼음을 받아요.':'솔라가 위성 온실에 다녀오는 중이에요. 돌아오면 혜성 얼음을 받아요.'):q?'혜성 얼음 '+s.materials.essence.leaf+' / 8 · 부족분은 반짝이 '+q.total+'개예요. 위성 온실에서 모을 수도 있어요.':'재료를 모두 모았어요. 원할 때 직접 조합할 수 있어요.'
  cta=known()?'인사하기':s.pending?'탄생까지 시간 이동':a&&a.end<=r.now?'솔라 맞이하기':'단서 이어 보기'
 }
 $('lead').innerHTML=pub.icon('nari')+'<div><small>'+(r.auto?'나리 추천 순서':'내가 고른 시간')+'</small><h1>'+title+'</h1></div>'
 $('detail').textContent=copy;$('do').textContent=cta;$('do').onclick=()=>act(action==='trip'?'trip-panel':action)
 $('return').textContent='귀환 '+waiting()
 $('thanks').textContent='고마움 '+thanks().length
 $('long').textContent=M.item(r).ready?'설치물 받기':'나리 임무'
 try{localStorage.setItem(key,JSON.stringify(r))}catch{$('status').textContent='이번 화면에서만 유지돼요.'}
}
function advance(ms){
 const old=pub.localDay(r.now),unclaimed=thanks().reduce((n,x)=>n+x.w.reward,0)
 r.now+=ms
 let msg=old!==pub.localDay(r.now)?'자정 · 이전 부탁의 반짝이 '+unclaimed+'개는 이월되지 않아요.':'체험 시간만 이동했어요.'
 if(r.s.pending&&M.action(r,'birth'))msg='백색왜성이 하늘에 왔어요.'
 draw(msg)
}
function rewards(){
 show('<h2>오늘의 작은 부탁</h2><small>한국 시간 자정에 바뀌어요. 조건이 맞을 때 친구마다 하루 한 번 받아요.</small>'+ready().map(({d,w})=>'<p><strong>'+d.nickname+'</strong>　'+w.text+'</p>'+(w.done?'<small>오늘의 고마움을 받았어요.</small>':w.ready?btn('thanks-'+d.uid,d.nickname+' · 반짝이 '+w.reward+'개 받기','main'):'<small>지금은 조건이 맞지 않아요.</small>')+(d.uid===3&&w.kind===1&&!w.done?btn(w.ready?'move':'window',w.ready?'달이를 창가에서 옮겨 보기':'달이를 창가로 옮기기'):'')).join('')+'<small>이 체험에서는 달이의 창가 자리만 옮겨 봐요.</small>')
}
function returns(){
 const a=r.s.adventures[0]
 show('<h2>귀환 소식</h2>'+(r.s.starTrips.trip?btn('trip','로제타 · 여우자리 보상 받기','main'):'')+(a?(a.end<=r.now?btn('home','솔라 · 위성 온실 보상 받기','main'):btn('wait','솔라 귀환까지 '+Math.ceil((a.end-r.now)/1000)+'초 이동')):'')+(!a&&!waiting()?'<p>기다리는 보상이 없어요.</p>':'')+'<small>다른 목표를 봐도 보상은 남아요.</small>')
}
function clue(){
 const s=r.s,a=s.adventures[0],q=pub.bundleQuote(s,target,r.now)
 if(known())return document.querySelector('[data-id="5"]').click()
 if(s.pending)return advance(s.pending.end-r.now)
 if(a)return returns()
 show('<h2>백색왜성의 단서</h2><p>'+pub.recipeHint(target.id)+'</p><strong>반짝 1 · 희귀 1 · 혜성 얼음 8</strong><p>혜성 얼음 '+s.materials.essence.leaf+'개 보유 · 반짝이 '+s.sparkles+'개</p>'+(q?((s.sparkles>=q.total?btn('buy','반짝이 '+q.total+'개로 부족분 사기','main'):'<small>부족분 구매에 반짝이 '+q.total+'개가 필요해요.</small>')+btn('out','솔라 · 위성 온실 20초')+'<small>탐험 중에는 솔라의 고마움을 받을 수 없어요. 자정 전이라도 자리가 바뀌면 조건이 달라져요.</small>'):btn('mix','세 재료로 조합하기','main')))
}
function act(id){
 if(id.startsWith('mode-')){r=M.fresh(id.includes('late'),id.includes('auto'));return draw()}
 if(id.startsWith('choose-')){r.focus=id.slice(7);r.auto=false;return draw()}
 switch(id){
  case 'clue':return clue()
  case 'trip-panel':return returns()
  case 'sky':return r.s.firstSkyGoal?returns():show('<h2>여우자리 · 완성 엽서</h2><div class="map">'+pub.art(pub.constellationFigure(M.sky.name),5)+'</div><p class="paper">'+M.sky.letter+'<br>— 로제타 보냄</p><small>별빛 5 / 5 · 별점 5 / 5</small>')
  case 'rest':return show('<h2>같은 움브라, 다른 하루</h2>'+ready().filter(x=>[2,3].includes(x.d.uid)).map(({d,w})=>'<p><strong>'+d.nickname+' #'+d.uid+'</strong><br>'+w.text+'</p>').join('')+'<small>이렇게 살펴봐도 임무와 보상은 바뀌지 않아요.</small>')
  case 'wait':return advance(r.s.adventures[0].end-r.now)
 }
 const before=r.s.sparkles
 if(!M.action(r,id))return draw('지금은 조건이 맞지 않아요.')
 const msg={item:'재진입 열 차폐판을 받았어요.',trip:'로제타 귀환 · 여우자리 완성!',out:'솔라가 위성 온실로 떠났어요.',home:'솔라의 선물을 받았어요.',buy:'부족한 재료를 샀어요.',mix:'1.4초 뒤에 만나요.',move:'달이가 창가에서 내려왔어요.',window:'달이가 창가로 돌아왔어요.'}
 const change=r.s.sparkles-before
 draw((msg[id]||'고마움을 받았어요.')+(change?' 반짝이 '+(change>0?'+':'')+change:''))
}
$('choose').onclick=()=>show('<h2>지금 하고 싶은 일</h2>'+btn('choose-clue','백색왜성 · 단서 이어 보기')+btn('choose-sky',r.s.firstSkyGoal?'여우자리 · 첫 완성':'여우자리 · 엽서 보기')+btn('choose-rest','잠시 별 구경')+'<p>여기에서 바뀌는 건 첫 화면이에요. 도감 목표와 별자리 목표는 따로 남아요.</p>')
$('config').onclick=()=>show('<h2>같은 밤을 다시 시작해요</h2><small>선택하면 이 체험 기록만 초기화해요. 한국 시간 12월 25일 · 시간 이동 버튼으로 진행해요.</small>'+btn('mode-choice','21시 · 내 목표 먼저')+btn('mode-auto','21시 · 나리 추천 먼저')+btn('mode-late','자정 20초 전 · 내 목표 먼저')+btn('mode-late-auto','자정 20초 전 · 나리 추천 먼저')+'<p>추천 순서만 비교해요. 실제 나리 화면 전체와 다른 예시예요.</p>')
$('long').onclick=()=>{
 const x=M.item(r)
 show('<h2>나리의 긴 여정</h2><strong>'+x.f.name+'</strong><p>'+x.condition+' · '+r.s.adventureCount+'/6회</p>'+(x.ready?btn('item','설치물 받기','main'):x.owned?'<small>이미 받았어요.</small>':btn('trip-panel','귀환 보상 보기'))+'<p>공개판의 현재 추천 순서</p>'+M.goals(r).map((g,i)=>'<small>'+(i+1)+' · '+g.title+'</small>').join('')+'<small>고른 목표와 추천 순서는 별개예요.</small>')
}
$('half').onclick=()=>advance(30000);$('five').onclick=()=>advance(300000)
$('return').onclick=returns;$('thanks').onclick=rewards
$('back').onclick=()=>$('sheet').close()
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)})
try{r=JSON.parse(localStorage.getItem(key));if(r)r.s=pub.restore(JSON.stringify(r.s),r.now)}catch{r=null}
if(!r)r=M.fresh()
draw()
