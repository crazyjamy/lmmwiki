const $=id=>document.getElementById(id),M=lab(pub),key='stellar83.postcard.v1',labels={pair:'밤이와 달이 · 마지막 5화',solo:'밤이만 있는 하늘',full:'자리가 꽉 찬 하늘',book:'50종 발견 · 관측 전',last:'50종 발견 · 마지막 한 종'}
let s,focusId,mode
const focusStar=()=>M.by(s,focusId),species=d=>pub.letters[d.id].ko,nameOf=d=>d.nickname||species(d).name
const locationOf=d=>s.departedStars[d.uid]?'별자리':d.stored?'보관함':'하늘'
const btn=(id,text,css='secondary')=>'<button data-act="'+id+'" class="'+css+'">'+text+'</button>'
const row=(a,b)=>'<div class="row">'+a+b+'</div>'
function save(){
 try{localStorage.setItem(key,JSON.stringify({mode,focusId,s}))}catch{$('status').textContent='이 브라우저에서는 이번 화면에서만 유지돼요.'}
}
function init(m){
 mode=m;s=M.setup(m);focusId=2;draw()
}
function show(html){
 $('panel').innerHTML=html
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
function smile(){
 const gaze=$('hero').querySelector('.pet-gaze')
 if(!gaze||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(gaze,base,3),start=performance.now()
 function tick(t){
  if(!gaze.isConnected)return
  if(t-start>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[focusId===2?0:1][focusId===2?'calm':'happy'],base,Math.max(0,t-start)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function draw(msg=''){
 $('sheet').close()
 const d=focusStar(),a=s.finalObservations[d.id],free=pub.roomCapacity(s)-pub.homeCount(s),n=pub.remainingSpecies(s).length
 const gone=!!s.departedStars[d.uid],ready=pub.farewellStatus(s,d)==='ready',finished=pub.finalStar(s,d)
 $('heading').textContent='발견 '+s.collectionBook.discovered.length+'종　·　성장 완료 '+(50-n)+'종'
 $('space').textContent='하늘 '+pub.homeCount(s)+' / '+pub.roomCapacity(s)+'　·　보관 '+pub.storedCount(s)+'　·　별자리 '+Object.keys(s.departedStars).length
 $('tag').textContent=locationOf(d)+'　·　'+species(d).name+' #'+d.uid
 $('hero').innerHTML=svg(catalogue.find(c=>c.id===d.id),'main')
 $('hero').setAttribute('aria-label',gone||d.stored?'기록 보기':'쓰다듬기')
 $('who').textContent=(d.uid===2?'♥ ':'')+nameOf(d)
 $('where').textContent='Lv.'+pub.level(d.xp)+'　·　이야기 '+d.readStories.length+' / 5편'
 let title,copy,actions
 if(gone||d.stored){
  title=gone?'별자리에서 지내는 중':'보관함에서 쉬는 중'
  copy=free?'빈자리가 있어요. 같은 이름과 기억을 지닌 이 친구가 돌아와요.':'하늘이 가득 찼어요. 돌아올 자리 한 칸이 필요해요. 다른 친구를 보관할 수 있어요.'
  actions=row(btn('records','기록 보기'),free?btn('return',gone?'다시 초대':'꺼내기','primary'):btn('space','자리 마련하기'))
 }else if(finished){
  title=n?'오늘도 함께 지내요':'모든 종의 성장을 마쳤어요'
  copy=n?'이 친구는 곁에 남아요. 이미 만난 같은 종의 친구도 계속 자랄 수 있어요.':'새 탄생은 끝났어요. 친구를 쓰다듬거나 함께한 엽서를 다시 펼쳐 보세요.'
  actions=row(btn('records','엽서와 추억','primary'),btn('stay','머무는 곳'))
 }else if(d.xp===10){
  title=ready?'마지막 관측을 앞두고':'아직 읽지 않은 이야기'
  copy=ready?'이 친구는 그대로 남아요. 관측을 마치면 '+species(d).name+'의 새 탄생이 끝나요.':'이야기 다섯 편을 읽은 뒤 다음 걸음을 정할 수 있어요.'
  actions=row(btn('records','기억 보기'),ready?btn('review','관측 미리 보기','primary'):btn('read','다음 이야기','primary'))
 }else{
  title=a?'천천히, 달이의 속도로':'함께 자라는 중'
  copy=a?'새로 합치지 않아도 손길과 탐험으로 자라요. 손길 '+(d.carePoints||0)+' / 3 · 경험치 '+d.xp+' / 10':'아직 마지막 관측 전이에요. 지금은 인사를 나눠요.'
  actions=row(btn('records','기억 보기'),btn('pet','쓰다듬기','primary'))
 }
 $('dock').innerHTML='<h1>'+title+'</h1><p>'+copy+'</p>'+actions
 $('status').textContent=msg||(gone?'별자리에서의 기록을 보고 있어요.':d.stored?'꺼낸 뒤에 인사할 수 있어요.':'별을 톡 눌러 인사해 보세요.')
 $('hero').onclick=()=>act(gone||d.stored?'records':'pet')
 save()
}
function friendLink(d,e){
 if(e.kind!=='friend'||e.shared)return ''
 const ids=e.key.slice(7).split(':').map(Number)
 if(!ids.includes(d.uid))return ''
 const other=M.by(s,ids.find(id=>id!==d.uid))
 if(!other)return ''
 return btn('visit-'+other.uid,nameOf(other)+' #'+other.uid+' · '+locationOf(other)+' 보기')
}
function records(d){
 const a=s.finalObservations[d.id],l=species(d)
 const first=a?.oldUid===d.uid?a:null
 const personal=a?.companions?.find(e=>e.oldUid===d.uid)||first
 const list=personal?.records||M.entries(s,d)
 const memory=list.filter(e=>e.kind!=='growth'||e.read).sort((x,y)=>Number(y.kind==='friend')-Number(x.kind==='friend')).map(e=>'<details><summary>'+e.title+(e.shared?' · 공통':'')+'</summary><p>'+e.body+'</p>'+friendLink(d,e)+'</details>').join('')
 show((a?'<div class="letter"><small style="color:#756074">'+l.name+' · 종의 엽서</small><h2>'+l.title+'</h2><p>'+l.story+'</p>'+l.front+'<br>'+l.back+'</div>':'')+'<h2 style="margin-top:12px">'+nameOf(d)+' #'+d.uid+' · '+(personal?'간직한 순간':'지금까지의 기록')+'</h2>'+memory+(first&&first!==personal?'<details><summary>처음 관측한 날</summary><p>'+first.records.find(e=>e.key===first.memoryKey).body+'</p></details>':''))
}
function act(action){
 const d=focusStar(),now=Date.now()
 if(action.startsWith('mode-'))return init(action.slice(5))
 if(action.startsWith('visit-')){focusId=+action.slice(6);return draw()}
 if(action.startsWith('move-')){
  const id=+action.slice(5),other=M.by(s,id)
  if(pub.storeDust(s,id,now).ok)return draw(nameOf(other)+' #'+id+' · 보관함에서 쉬어요.')
 }
 if(action==='pet'){
  const r=pub.pet(s,now,d.uid)
  if(!r.ok){$('status').textContent=r.message;return}
  draw(d.xp===10&&r.grew?'마지막 이야기가 열렸어요.':'손끝에 작은 빛이 머물렀어요.');smile()
 }else if(action==='records')records(d)
 else if(action==='read'){
  const e=M.entries(s,d).find(e=>e.kind==='growth'&&!e.read)
  show('<h2>'+e.title+'</h2><p>'+e.body+'</p>'+btn('finish','다 읽었어요','primary'))
 }else if(action==='finish'){
  const e=M.entries(s,d).find(e=>e.kind==='growth'&&!e.read)
  if(e&&pub.readStory(s,d.uid,e.index).ok)draw('이야기를 간직했어요.')
 }else if(action==='review'){
  const e=pub.farewellMemory(M.entries(s,d))
  show('<h2>'+nameOf(d)+'의 마지막 관측</h2><strong>'+e.title+'</strong><p class="memory">'+e.body+'</p><p>이 친구와 지금 있는 같은 종의 친구는 남아요. 앞으로 무료 탄생과 조합에서 '+species(d).name+' 종류가 빠져요. 이 결정은 되돌릴 수 없어요.</p>'+btn('later','다음에 정하기')+btn('observe','관측하고 엽서 받기','primary'))
 }else if(action==='later')draw('오늘도 같은 하늘에 있어요.')
 else if(action==='observe'){
  if(M.observe(s,d,now)){draw('관측을 마쳤어요. 친구는 그대로예요.');records(d)}
 }else if(action==='stay'){
  show('<h2>'+nameOf(d)+' #'+d.uid+'의 자리</h2><p>그대로 함께 지내도 좋아요. 보관하거나 배웅하면 하늘 한 칸이 비고 골드 생산은 쉬어요.</p>'+btn('later','계속 함께 지내기','primary')+btn('store','보관함에서 쉬기')+btn('confirm','별자리로 배웅하기'))
 }else if(action==='confirm'){
  show('<h2>'+nameOf(d)+' #'+d.uid+' 배웅하기</h2><p>추억은 도감에 남아요. 다시 만나려면 하늘에 한 자리가 필요해요. 돌아오는 친구의 이름과 번호는 같아요.</p>'+btn('later','함께 지내기')+btn('depart','추억을 간직하고 배웅하기'))
 }else if(action==='depart'){
  if(M.depart(s,d,now))draw('배웅했어요. 지금은 별자리의 기록이에요.')
 }else if(action==='store'){
  const r=pub.storeDust(s,d.uid,now);draw(r.ok?'잠시 보관함에서 쉬어요.':r.message)
 }else if(action==='return'){
  const r=d.stored?pub.takeOutDust(s,d.uid,now):pub.inviteStar(s,d.uid,now)
  draw(r.ok?'다시 만나 반가워요, '+nameOf(d)+'!':'하늘에 빈자리가 필요해요.')
  if(r.ok)smile()
 }else if(action==='space'){
  show('<h2>누가 보관함에서 쉴까요?</h2><p>선택한 친구만 보관해요. 초대는 돌아가서 직접 결정해요.</p>'+s.dusts.filter(x=>!x.stored).map(x=>btn('move-'+x.uid,nameOf(x)+' #'+x.uid+' 보관하기')).join(''))
 }
}
$('settings').onclick=()=>show('<h2>어느 밤부터 볼까요?</h2><p>선택하면 이 체험 기록만 초기화해요.</p>'+Object.entries(labels).map(([id,label])=>btn('mode-'+id,label,id===mode?'current':'')).join(''))
$('more').onclick=()=>show('<h2>친구 찾기</h2><p>♥는 밤이에게만 남아요. 친구를 고르면 지금 있는 곳을 살펴봐요.</p>'+[...s.dusts,...Object.values(s.departedStars).map(x=>x.star)].sort((a,b)=>a.uid-b.uid).map(x=>btn('visit-'+x.uid,(x.uid===2?'♥ ':'')+nameOf(x)+' #'+x.uid+' · '+locationOf(x),x.uid===focusId?'current':'')).join(''))
$('back').onclick=()=>$('sheet').close()
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act)})
let saved
try{saved=JSON.parse(localStorage.getItem(key));if(saved){s=pub.restore(JSON.stringify(saved.s),Date.now(),{allowEmpty:true});focusId=saved.focusId;mode=saved.mode}}catch{saved=null}
if(saved&&focusStar())draw();else init('pair')
