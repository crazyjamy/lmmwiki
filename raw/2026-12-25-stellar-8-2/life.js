const $=id=>document.getElementById(id),M=lab(pub),{setup,by,combine,income,refill}=M
let lv=5,stored=false,pod=false,base,fav,phase,keep,out
function reset(){
 base=setup(lv,stored,pod);fav=base.ids[1];phase='start';keep=null;out=null;draw()
}
const name=id=>by(base.s,id).nickname
const num=n=>n.toLocaleString('ko-KR')
function show(html){
 $('panel').innerHTML=html
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
function smile(id){
 const a=$('f'+id)?.querySelector('.pet-gaze')
 if(!a||reduced)return
 const baseFace=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(a,baseFace,3),start=performance.now()
 function tick(t){
  if(!a.isConnected)return
  if(t-start>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[lv===1?1:0][id===base.ids[0]?'happy':'calm'],baseFace,Math.max(0,t-start)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function card(d){
 const marked=fav===d.uid
 return '<div class="friend '+(d.uid===keep?'active':'')+'" id="f'+d.uid+'"><button aria-label="'+d.nickname+' 좋아하는 친구" aria-pressed="'+marked+'" data-fav="'+d.uid+'">'+(marked?'♥':'♡')+'</button>'+'<button class="greet" aria-label="'+d.nickname+'와 인사하기" data-hi="'+d.uid+'">'+svg(catalogue.find(c=>c.id===d.id),d.uid)+'</button>'+'<strong>'+d.nickname+' · Lv.'+pub.level(d.xp)+'</strong><small>#'+d.uid+'　'+(d.stored?'보관함':'하늘')+'</small></div>'
}
function draw(){
 const done=phase==='done',s=done?out.s:base.s,[a,b]=base.ids,other=keep===a?b:a
 $('heading').textContent='은하계 Lv.'+lv+'　·　'+(lv===1?'솔라':'움브라')
 $('space').textContent='하늘 '+pub.homeCount(s)+' / '+pub.roomCapacity(s)+'　·　보관함 '+pub.storedCount(s)+'　·　'+(pod?'포드 Lv.3':'가구 없음')
 $('sky').innerHTML=(done?[keep]:[a,b]).map(id=>card(by(s,id))).join('')
 $('sky').querySelectorAll('[data-hi]').forEach(btn=>btn.onclick=()=>{
  const id=+btn.dataset.hi
  draw();smile(id)
  $('status').textContent=done?name(id)+' · 반갑게 빛을 흔들어요.':lv===1?name(id)+' · '+(id===a?'먼저 다가와요.':'눈을 살짝 감아요.'):id===a?'밤이 · 솔라와 처음 만난 밤을 기억해요.':'달이 · 로제타와 처음 만난 밤을 기억해요.'
 })
 $('sky').querySelectorAll('[data-fav]').forEach(btn=>btn.onclick=()=>{
  const id=+btn.dataset.fav;fav=fav===id?null:id;draw();smile(id)
 })
 $('status').textContent=done&&fav===other?'♥ '+name(other)+'의 표시는 다른 별에게 옮기지 않았어요.':fav?'♥ '+name(fav)+' · 좋아하는 친구':'♡를 눌러 좋아하는 친구를 표시해 보세요.'
 const dock=$('dock')
 const button=(action,label,css='secondary')=>'<button class="'+css+'" data-do="'+action+'">'+label+'</button>'
 const row=(x,y)=>'<div class="row">'+x+y+'</div>'
 let title,copy,actions,warn=''
 if(phase==='start'||phase==='stay'){
  title=phase==='stay'?'둘의 이름을 그대로 간직해요':'두 친구를 어떻게 만날까요?'
  copy=phase==='stay'?'둘 다 남아 있어요. 지금도 나중에도 다시 생각할 수 있어요.':stored?'보관함에서는 골드가 쌓이지 않아요. 두 친구가 하늘에 함께 있어야 합칠 수 있어요.':'두 친구를 눌러 인사해 보세요. 합치면 한 친구가 자라며 새 이야기가 열려요.'
  actions=phase==='stay'?button('choose','합친 모습도 미리 보기'):row(button('stay','둘 다 남기기'),button('choose','합치기 미리 보기'))
 }else if(phase==='choose'){
  title=lv===1?'처음 만난 해솔이 자라요':'어느 친구가 남을까요?'
  copy=lv===1?'첫 솔라 안내에서는 처음 만난 친구가 남아요.':'레벨이 낮은 친구를 골라도 성장 결과는 같아요. 남는 친구의 이름과 자리가 이어져요.'
  actions=(lv===1?button(a,'해솔이 남는 모습 보기'):row(button(a,name(a)+' 남기기'),button(b,name(b)+' 남기기')))+button('stay','둘 다 남기기','plain')
 }else if(phase==='review'){
  const x=combine(base,keep),d=by(x.s,keep)
  title=name(keep)+' Lv.'+pub.level(d.xp)+' · '+(pub.level(d.xp)-1)+'화까지 열려요'
  copy=(x.swap?'솔라와 '+name(b)+'의 자리를 바꿔 합친 뒤 솔라를 다시 꺼내요. ':stored?name(b)+'을 꺼내 합쳐요. ':'')+'다음 5분 골드 '+num(income(s))+' → '+num(income(x.s))+' · 하늘 빈자리 '+(pub.roomCapacity(s)-pub.homeCount(x.s))+'칸'
  warn=(fav===other?'♥ ':'')+name(other)+' #'+other+' · 합친 뒤 따로 만날 수 없어요.'
  actions=row(button('stay','둘 다 남기기'),button('commit','시안에서 합치기','primary'))+button('choose',lv===1?'첫 안내 보기':'남을 친구 바꾸기','plain')
 }else{
  title=name(keep)+'의 '+(pub.level(out.result.dust.xp)-1)+'화가 열렸어요'
  copy=(lv===1?'처음으로 이야기를 읽을 수 있어요. ':'읽은 이야기 2편을 간직했어요. ')+(out.swap?'솔라를 다시 꺼내 지금은 솔라가 선택됐어요.':'지금 선택한 친구는 '+name(keep)+'예요.')
  actions=row(button('record','지난 만남 보기'),button('reset','처음부터 비교'))
 }
 dock.innerHTML='<h1>'+title+'</h1><p>'+copy+'</p>'+(warn?'<p id="warn">'+warn+'</p>':'')+actions
 dock.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
  const act=btn.dataset.do
  if(act==='reset')return reset()
  if(act==='record')return record(other)
  keep=+act||keep
  phase=+act?'review':act
  if(act==='commit'){out=combine(base,keep);phase='done'}
  if(phase==='stay'||phase==='choose')keep=null
  draw()
  if(phase==='done')smile(keep)
  if(phase==='stay'){smile(a);smile(b)}
 })
}
function record(other){
 show('<h2>두 친구가 함께한 밤</h2><p>'+name(other)+' #'+other+' → '+name(keep)+' #'+keep+'<br>새로 같은 종을 만나도 '+name(other)+'의 이름과 번호는 돌아오지 않아요.</p>'+(lv===1?'':'<p>합치기 전, 밤이는 솔라를 만났고 달이는 로제타를 만났어요. 둘이 서로 처음 만난 기록도 있어요.</p><p>합친 뒤 솔라와 로제타의 만남은 모두 '+name(keep)+'의 번호에 연결돼요. 둘의 첫 만남은 #2와 #3으로 남아요.</p>')+'<small>합치기 전 이름은 이 체험 동안만 보여요.</small>')
}
$('more').onclick=()=>{
 const x=combine(base,keep||base.ids[0]),z=refill(x.s)
 show('<h2>하늘 전체의 골드</h2><table><tr><th>선택</th><th>5분</th><th>7일</th></tr>'+[['둘 다 유지',base.s],['합치기',x.s],['합친 뒤 조합',z.s]].map(([k,s])=>'<tr><th>'+k+'</th><td>'+num(income(s))+'</td><td>'+num(income(s,7))+'</td></tr>').join('')+'</table><p>하루 한 번 5분씩 들어와 시작과 끝에 받아요. 첫날은 빈 상태로 시작하고, 다음 날부터 자리를 비운 동안 최대 30분이 쌓여요.</p><p>같은 종을 조합하면 1.4초 뒤 새 친구가 '+(z.baby.stored?'보관함에 들어가요. 하늘이 가득 차 있어 생산량은 그대로예요.':'하늘에 와요.')+'</p><small>재료가 전부 없을 때 보충 비용은 반짝이 '+(lv===1?27:41)+'개예요. 가구 구매 비용과 교대 시간은 제외했어요.</small>')
}
$('settings').onclick=()=>{
 show('<h2>어느 하늘을 볼까요?</h2>'+[[1,'첫 솔라'],[5,'움브라 두 친구'],[25,'마지막 성장']].map(([n,label])=>'<button data-lv="'+n+'" aria-pressed="'+(n===lv)+'">Lv.'+n+' · '+label+'</button>').join('')+'<button id="storage" aria-pressed="'+stored+'">두 번째 친구 · '+(stored?'보관함':'하늘')+'</button><button id="pod" aria-pressed="'+pod+'">달 착륙 포드 Lv.3 · '+(pod?'설치':'없음')+'</button><small>설정을 바꾸면 이 시안만 처음부터 시작해요.</small>')
 const change=()=>{reset();$('settings').onclick()}
 $('panel').querySelectorAll('[data-lv]').forEach(btn=>btn.onclick=()=>{lv=+btn.dataset.lv;change()})
 $('storage').onclick=()=>{stored=!stored;change()}
 $('pod').onclick=()=>{pod=!pod;change()}
}
$('back').onclick=()=>$('sheet').close()
reset()
