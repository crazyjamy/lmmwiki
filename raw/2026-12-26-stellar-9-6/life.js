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
const modes={'':'50종 성장 완료',discovery:'50종 발견 · 성장 완료 0종',last:'마지막 관측 직전',away:'로제타 #3을 배웅한 뒤',blank:'함께한 기록 없는 방'}
const mode=Object.hasOwn(modes,location.hash.slice(1))?location.hash.slice(1):'',key='stellar96.v1.'+mode
const day='2026-12-26',ori=pub.editions.find(e=>e.id==='Ori')
function observe(s,d,t=Date.now()){
 return pub.completeObservation(s,d.uid,pub.readableRecords(s,d),t)
}
function depart(s,d,t=Date.now()){
 return pub.completeCompanionFarewell(s,d.uid,pub.readableRecords(s,d),t)
}
function fresh(now=Date.now()){
 const t=now-360000,s=pub.createState(t)
 s.roomLevel=3
 for(let i=1;i<=50;i++){
  if(!pub.mix(s,{},t+i*2000,()=>((i===50?2:i)+.5)/50).ok)throw Error('예시 탄생 실패')
  pub.finishMix(s,t+i*2000+1500)
 }
 if(!pub.swapStoredDust(s,51,4,t+110000).ok)throw Error('예시 교대 실패')
 for(let i=0;i<5;i++)pub.creditReturn(s,'솔라',day,'crumb','Ori')
 for(let i=0;i<5;i++)pub.markChapterRead(s,ori,i,day)
 delete s.monthlySky.entries.Ori.finalPending
 s.monthlySky.entries.Ori.cardSeen=true
 const main=s.dusts[2],twin=s.dusts[50]
 if(mode==='discovery'){
  main.xp=4;main.readStories=[0,1]
 }else{
  for(const d of s.dusts.slice(0,50)){
   d.xp=10;d.readStories=[0,1,2,3,4]
   if((mode!=='last'||d.uid!==3)&&!observe(s,d,t+120000+d.uid))throw Error('관측 실패 '+d.uid)
  }
 }
 twin.xp=9;twin.readStories=[0,1,2,3]
 if(mode==='away'&&!depart(s,main,t+150000))throw Error('배웅 실패')
 s.selectedUid=mode==='away'?51:3
 const empty=mode==='blank'
 return {s:pub.restore(JSON.stringify(s),now),page:'home',events:[],start:now,marks:empty?{}:{3:0,51:2},plays:empty?{}:{3:'왼쪽',51:'오른쪽'},petNotes:{},filter:'all',dex:'pink',scroll:0}
}
let r,timer
try{r=JSON.parse(localStorage.getItem(key))}catch{}
r??=fresh()
r.page=r.s.pending?'wait':'home';r.note='';r.events.push([Math.round((Date.now()-r.start)/1000),'방문 시작',r.s.selectedUid])
const all=()=>r.s.dusts,find=u=>all().find(x=>x.uid===u)||r.s.departedStars[u]?.star,active=()=>find(r.s.selectedUid)
const room=()=>all().filter(x=>!x.stored),box=()=>all().filter(x=>x.stored),away=d=>!!r.s.departedStars[d.uid]
const name=d=>info(d.id).name+' #'+d.uid,place=d=>away(d)?'별자리':d.stored?'보관함':'방'
const full=()=>!pub.remainingSpecies(r.s).length,grown=()=>50-pub.remainingSpecies(r.s).length
const badge=d=>r.s.finalObservations[d.id]?.oldUid===d.uid?'마지막 관측을 마쳤어요':pub.finalStar(r.s,d)?'성장을 마쳤어요':pub.remainingCompanion(r.s,d)?'돌보며 자라는 중':'Lv.'+pub.level(d.xp)
const btn=(a,t,c='')=>'<button data-a="'+a+'" class="'+c+'">'+t+'</button>'
function save(next=r){
 try{localStorage.setItem(key,JSON.stringify(next));el('warn').textContent='';return true}
 catch{el('warn').textContent='저장할 수 없어요. 브라우저 저장 공간을 확인해 주세요.';return false}
}
function go(p,note=''){r.page=p;r.note=note;draw()}
function commit(next,p,note=''){
 next.page=p;next.note=note
 if(!save(next))return false
 r=next;draw();return true
}
const row=d=>btn('pick:'+d.uid,pic(d.id,'r'+d.uid)+'<div>'+name(d)+'<small>'+place(d)+(r.plays[d.uid]?' · '+r.plays[d.uid]+' 빛':'')+(r.marks[d.uid]!=null?'<br>☾ '+ori.episodes[r.marks[d.uid]][0]:'')+'</small></div>›','row')
const memory=(a,i,k,v)=>btn(a,'<i>'+i+'</i><div><small>'+k+'</small>'+v+'</div>›','memory')
const list=()=>[...room(),...box(),...Object.values(r.s.departedStars).map(e=>e.star)]
function draw(){
 clearTimeout(timer)
 const d=active(),u=d.uid,p=r.page,m=r.marks[u],l=r.plays[u],h=name(d)
 const title='<h1>'+h+'</h1><small>'+badge(d)+'</small>'
 const hero='<div class="sky"><button id="portrait" aria-label="쓰다듬기" class="star chosen" data-a="pet">'+pic(d.id,u)+'</button></div>'
 const note='<div class="message" role="status">'+r.note+'</div>'
 q('header').innerHTML='<b>✧　별이 머무는 곳</b>'+btn('lab','체험 설정','bare')
 q('nav').innerHTML=['home','friends','dex'].map((a,i)=>btn(a,['내 방','친구들','도감'][i],a===p?'on':'bare')).join('')
 area.className=['home','play'].includes(p)?'home':''
 let html=''
 if(p==='home'){
 html=title+hero+note+'<div>'+memory('play','✧',l?'지난 놀이 · '+l+'으로':'첫 놀이','빛 주고받기')+memory('book','☾',m==null?'함께 읽기':'함께 읽은 글 · '+(m+1)+'편',ori.episodes[m??0][0])+'<div class="line">'+btn('pet','쓰다듬기')+btn('profile','성장 기록')+'</div></div>'
 }else if(p==='play'){
 html='<h2>'+h+' · 빛 주고받기</h2>'+hero+note+'<div class="panel"><small>'+(l?'지난번엔 '+l+'으로 빛을 보냈어요.':'어느 쪽에서 빛을 보낼까요?')+'</small><div class="line">'+btn('send:왼쪽','✧ 왼쪽')+btn('send:오른쪽','오른쪽 ✧')+'</div></div>'
 }else if(p==='book'||p==='letter'){
 const [t,b]=ori.episodes[r.chapter]
 html='<div class="panel reading"><small>'+ori.title+' · '+(p==='book'?h+' · '+(r.chapter+1)+'/5':pub.status(r.s,ori,day).sender+'의 엽서 · 본문')+'</small>'+pub.art(pub.constellationFigure(ori.name),99)+(p==='book'?'<h2>'+t+'</h2><p>'+b+'</p>'+note+btn('mark',m===r.chapter?'이 편에 책갈피가 있어요':'이 편에 책갈피 꽂기','full primary')+'<div class="line">'+(r.chapter?btn('prev','이전 편'):'')+btn('letter','솔라의 엽서')+(r.chapter<4?btn('next','다음 편'):'')+'</div>':'<p>'+ori.letter+'</p>'+btn('backBook','읽던 글로'))+'</div>'
 }else if(p==='profile'){
 const final=pub.finalStar(r.s,d),other=pub.remainingCompanion(r.s,d)
 html='<div class="panel">'+title+'<div class="portrait">'+pic(d.id,u)+'</div>'+note+'<p>성장 '+d.xp+'/10 · 읽은 이야기 '+d.readStories.length+'/5</p>'+(final?'성장을 마쳐도 함께 놀고 글을 읽을 수 있어요.':other?'같은 종의 관측이 끝나도 쓰다듬기와 탐험으로 자라요.':'같은 종과 만나 자라요.')+(d.xp===10&&!d.readStories.includes(4)?btn('story','다섯 번째 이야기','full primary'):'')+(d.xp===10&&d.readStories.length===5&&!r.s.finalObservations[d.id]?btn('confirm','마지막 관측','full primary'):'')+btn('pet','쓰다듬기','full')+'</div>'+list().filter(x=>x.id===d.id&&x.uid!==u).map(row).join('')
 }else if(p==='story'){
 const st=pub.STORIES[d.id][4];html='<div class="panel reading"><small>'+h+'</small><h2>'+st.title+'</h2><p>'+st.body+'</p>'+btn('read','다 읽었어요')+'</div>'
 }else if(p==='confirm'){
 html='<div class="panel"><h2>'+h+'의 마지막 관측</h2><p>이 친구는 방에 남아요. 앞으로 이 종의 별은 새로 태어나지 않아요.</p>'+(grown()===49?'<p>50종 모두 관측을 마치면 새 별의 탄생이 끝나요.</p>':'')+btn('observe','관측 마치기','full primary')+btn('profile','나중에','full')+'</div>'
 }else if(p==='friends'){
 html='<h2>함께한 친구들</h2><small>방 '+room().length+' · 보관함 '+box().length+' · 별자리 '+Object.keys(r.s.departedStars).length+'</small>'+note+list().map(row).join('')
 }else if(p==='visit'){
 const x=find(r.target)
 html='<div class="panel"><small>'+place(x)+'</small><h2>'+name(x)+'</h2><div class="portrait">'+pic(x.id,x.uid)+'</div>'+note+(away(x)?(room().length<pub.roomCapacity(r.s)?btn('invite','방으로 초대하기','full primary'):'대신 보관할 친구를 고르면 초대해요.'+room().map(y=>btn('invite:'+y.uid,name(y)+' 보관 후 초대','full')).join('')):room().length<pub.roomCapacity(r.s)?btn('take','방으로 데려오기','full primary'):'이 친구와 자리를 바꿔 보관함으로 갈 친구를 골라 주세요.'+room().map(y=>btn('swap:'+y.uid,name(y)+' 보관하기','full')).join(''))+btn('friends','취소','full')+'</div>'
 }else if(p==='dex'){
 html='<div class="panel"><h2>발견 50종 · 성장 완료 '+grown()+'종</h2><small>현재 '+all().length+'마리와 함께해요.</small>'+(full()?'<p>새 별의 탄생이 끝났어요.</p>':btn('mix','무료 만남','full'))+note+'</div><div class="grid">'+pub.DUSTS.map(x=>btn('species:'+x.id,pic(x.id,x.id)+x.name+'<small>'+(r.s.finalObservations[x.id]?'성장 완료':'성장 중')+'</small>')).join('')+'</div>'
 }else if(p==='species')html='<h2>'+info(r.dex).name+'</h2>'+list().filter(x=>x.id===r.dex).map(row).join('')
 else if(p==='wait'){
 html='<h2>별이 태어나고 있어요</h2>'
 timer=setTimeout(()=>act('finish'),Math.max(0,r.s.pending.end-Date.now()+10))
 }else if(p==='lab'){
 html='<div class="panel"><h2>9-6 · 비교할 저장</h2><small>독립 예시예요. 장면마다 선택과 기록을 이 기기에 따로 남겨요. 탐험과 배웅 과정은 생략했어요.</small>'+Object.entries(modes).map(([k,v])=>btn('mode:'+k,v,'full '+(k===mode?'on':''))).join('')+btn('reset','이 장면 초기화…','full')+'<details><summary>최근 행동 · 첫 시작부터 초</summary>'+r.events.slice(-25).map(([t,a,i])=>t+'초 · '+a+' #'+i).join('<br>')+'</details></div>'
 }else if(p==='reset')html='<p>이 장면의 체험 기록을 지울까요?</p>'+btn('clear','처음부터')+btn('lab','취소')
 area.innerHTML=html;area.scrollTop=0
}
function act(code){
 const [a,v]=code.split(':'),d=active(),u=d.uid
 if(r.s.pending&&a!=='finish')return
 if(a==='mode'){location.hash=v;location.reload();return}
 if(a==='clear'){commit(fresh(),'home');return}
 if(a==='send'){
  if(q('.trail'))return
  if(reduced)return act('done:'+v)
  q('.sky').insertAdjacentHTML('beforeend','<span class="trail" style="--x:'+(v==='왼쪽'?'-':'')+'100px">✦</span>')
  greet()
  timer=setTimeout(()=>act('done:'+v),reduced?0:1500);return
 }
 const n=structuredClone(r),s=n.s
 let dest=a,note=''
 if(a==='play'||a==='book')n.chapter=n.marks[u]??0
 if(a==='done'){n.plays[u]=v;dest='play';note=v+'으로 빛이 돌아왔어요.'}
 if(a==='next'||a==='prev'||a==='backBook'){n.chapter+=a==='next'?1:a==='prev'?-1:0;dest='book'}
 if(a==='mark'){n.marks[u]=n.chapter;dest='book';note=name(d)+'의 책갈피를 남겼어요.'}
 if(a==='pick'){
  const x=find(+v)
  if(x.stored||away(x)){n.target=x.uid;dest='visit'}
  else{s.selectedUid=x.uid;dest='home'}
 }
 if(a==='species'){n.dex=v}
 if(['invite','take','swap'].includes(a)){
  if(a==='invite'&&v&&!pub.storeDust(s,+v).ok)return go('visit','보관함에 빈자리가 필요해요.')
  const z=a==='invite'?pub.inviteStar(s,n.target):a==='take'?pub.takeOutDust(s,n.target):pub.swapStoredDust(s,n.target,+v)
  if(!z.ok)return go('visit','방에 빈자리가 필요해요.')
  s.selectedUid=n.target;dest='home'
 }
 if(a==='observe'){if(!observe(s,d))return;dest='home';note='관측을 마쳤어요. '+name(d)+'는 그대로 곁에 있어요.'}
 if(a==='read'){if(!pub.readStory(s,u,4).ok)return;dest='profile'}
 if(a==='pet'){
  if(q('.trail'))return
  const z=pub.pet(s,Date.now(),u)
  dest=r.page;note=z.ok?(z.grew?'한 뼘 자랐어요.':'살며시 쓰다듬었어요.') : z.message
 }
 if(a==='mix'){const z=pub.mix(s,{});if(!z.ok)return go('dex',z.message||'빈자리를 확인해 주세요.');dest='wait'}
 if(a==='finish'){const z=pub.finishMix(s);if(!z)return draw();dest='dex';note=name(z.dust)+' · '+place(z.dust)}
 n.events.push([Math.round((Date.now()-n.start)/1000),code,s.selectedUid]);n.events=n.events.slice(-100)
 if(commit(n,dest,note)&&el('portrait')&&a==='pet')greet()
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b)act(b.dataset.a)})
save();draw()
