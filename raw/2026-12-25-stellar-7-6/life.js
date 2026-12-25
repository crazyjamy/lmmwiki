const star=i=>state.dusts.find(d=>d.uid===i+1)
const status=i=>!star(i)?'지난 기록':star(i).stored?'보관 중':pub.isAway(state,i+1)?mode===5?'귀환 대기':'모험 중':'생활 중'
const home=i=>pub.starZone(star(i))
const live=i=>status(i)==='생활 중'
const where=i=>live(i)?skies[home(i)]:status(i)
const label=i=>name(i)+' #'+(i+1)
const locals=zone=>state.dusts.filter(d=>!d.stored&&!pub.isAway(state,d.uid)&&pub.starZone(d)===zone).map(d=>d.uid-1)
const skies=['첫빛','물안개','노을'],key76='stellar76.home.v1',labels=['처음 방문','같은 별명','달이 이사','달이 보관 중','달이 모험 중','달이 귀환 대기','달이 합치기 후','♡ 달이와 재회']
let n,same,mode,focus,seat,z,t,personal,paused,last,shown=[],nodes=[],w,h,state,data,persist=true,tip='',until=0
let turns=[],slot=-1,scene,arrival=[],arrived=0
const fid='cushion',epoch=Date.UTC(2026,11,25,3)
const now=()=>epoch+Math.round((data.elapsed+t)*1000)
const podZone=()=>pub.propZone(state,fid)
const near=i=>!!scene.get(i+1)?.near
function save(){
 data.s=state;data.at=data.elapsed+t
 try{localStorage.setItem(key76,JSON.stringify(data));persist=true}catch{persist=false}
 $('foot').textContent=persist?'7-6 통합 체험 · 이 브라우저에만 저장해요':'7-6 통합 체험 · 현재 탭에서만 이어져요'
}
function inspect(){
 scene=pub.lifeScene(state)
 pub.observeLife(state,now(),scene)
}
function fresh(N=20,m=0,wide=false){
 n=N;mode=m;same=m===1
 const s=pub.createState(epoch)
 s.roomLevel=25;s.ownedFurniture=[fid];s.furnitureLevels={[fid]:3}
 s.dusts=Array.from({length:n},(_,i)=>{
  const d={...s.dusts[0],uid:i+1,id:species(i).id,nickname:name(i),xp:8,stored:i===1&&m===3}
  pub.setStarZone(d,i===1&&m===2?2:i%2)
  d.goldRemaining=pub.goldInterval(s,d);d.goldAt=epoch+d.goldRemaining
  s.roomPositions.dust[i+1]=i<2?{x:35+30*i,y:48}:{x:8+((i-2)%8)*12,y:14+Math.floor((i-2)/8)*3}
  return d
 }).filter(d=>m!==6||d.uid!==2)
 s.nextUid=n+1;s.roomPositions.furniture[fid]={x:50,y:56}
 pub.toggleFurniture(s,fid,epoch)
 if(m===4)s.adventures=[{uid:2}]
 if(m===5)s.starTrips={trip:{uid:2,end:epoch,goldPaused:true}}
 data={n,mode:m,recent:0,pin:m?1:null,recall:[0,m===2?3:1,m===2?1:null],mem:{},visits:0,events:[],interest:null,s,at:0,wide,all:false,round:0}
 restart()
}
function restart(){
 n=data.n;mode=data.mode;same=mode===1;state=data.s
 data.elapsed=data.at;data.round++
 t=0;slot=-1;arrival=[];arrived=0;tip='';until=0;paused=false;personal=null;last='';focus=-1;seat=-1;z=0
 $('sheet').close();$('pause').textContent='멈춤'
 layout();inspect()
 const target=data.recent
 if(target!=null&&live(target))visit(home(target),target)
 else {visit(0,-1);if(target!=null)tell(label(target)+' · '+where(target))}
 save();refresh();draw()
}
function load(){
 if(!persist&&data){restart();return}
 try{
 const d=JSON.parse(localStorage.getItem(key76))
 if(d&&[20,50].includes(d.n)&&labels[d.mode]&&d.s?.dusts&&d.mem&&d.events){data=d;restart();return}
 }catch{}
 fresh()
}
function record(e){
 data.events.unshift({...e,time:Math.floor(t),round:data.round})
 data.events.length=Math.min(50,data.events.length)
}
function plan(ids,k){
 if(!ids.length)return {ids:[],kind:'quiet'}
 const base=(data.round-1)*(ids.length>12?2:1)+4*Math.floor(k/3)+Math.floor(4*Math.floor(k/3)/ids.length)
 const at=j=>ids[(base+j)%ids.length]
 const group=k%3===0&&ids.length>1?[at(0),at(1)]:[at(k%3===1?2:3)]
 // Leave a social slot intact. The first solo slot can show the nearest favorite.
 if(k<2&&ids.length>=3&&near(at(0))){
  if(k===1)group[0]=at(0)
  // A crowded group may only have one chance per resident.
  if(k===0&&ids.length>12)group[0]=at(2)
 }
 const i=group[0]
 return {ids:group,kind:group.length===2?'pair':near(i)?'pod':data.mem[i]?'again':k%3===1?'nap':'look'}
}
function schedule(){
 const k=varied.findLastIndex(v=>v<=t)
 if(k!==slot){
  slot=k;turns=skies.map((_,j)=>({...plan(locals(j),k),z:j}))
  if(personal)interrupt([personal.i])
 }
 if(t-varied[k]>=10){
  let changed=false
  for(const e of turns)if(!e.done){
   e.done=true
   if(!e.cancel&&e.ids.length&&e.ids.every(i=>live(i)&&home(i)===e.z)){
    if(['pair','pod','again'].includes(e.kind)){record(e);changed=true}
   }
  }
  if(changed)save()
 }
}
function interrupt(ids,prop=false){
 for(const e of turns)if(!e.done&&(e.ids.some(i=>ids.includes(i))||prop&&e.kind==='pod'))e.cancel=true
}
function describe(e){
 const [i,j]=e.ids
 if(e.kind==='pair')return name(i)+' ↔ '+name(j)+'　빛을 주고받아요.'
 if(e.kind==='pod')return i===0?'밤이가 포드 쪽으로 데굴 굴러요.':i===1?'달이가 포드에 가만히 기대요.':name(i)+' · 포드 곁에서 쉬어요.'
 if(e.kind==='again')return name(i)+' · 함께 건넨 빛을 다시 띄워요.'
 if(e.kind==='hand')return label(i)+'에게 빛을 건넸어요.'
 if(e.kind==='move')return e.ids.map(name).concat(e.prop?['포드']:[]).join(' · ')+' → '+skies[e.z]+' 이동'
 return name(i)+(e.kind==='nap'?' · 달빛 아래 쉬어요.':' · 먼 별을 바라봐요.')
}
function tell(text){tip=text;until=t+3}
function show(title,html){
 $('heading').textContent=title;$('panel').innerHTML=html;$('sheet').scrollTop=0;$('close').textContent='하늘로 돌아가기'
 if(!$('sheet').open)$('sheet').showModal()
}
$('close').onclick=()=>$('sheet').close()
function visit(zone,i=data.recall[zone]){
 if(personal||!pub.viewZone(state,zone))return
 z=zone;focus=-1;seat=-1;last='';until=0
 if(i!=null&&i>=0&&live(i)&&home(i)===zone&&pub.selectDust(state,i+1))focus=i
 else if(i!=null&&i>=0)tell(label(i)+' · '+where(i))
 $('sheet').close();refresh();draw()
}
function choose(i){
 if(personal)return
 if(!live(i)){
 const reason=['','','','보관함에 있어요. 여기서 자동으로 꺼내지 않아요.','모험을 마치고 돌아오면 다시 만날 수 있어요.','모험이 끝났어요. 귀환을 확인하기 전까지 자리를 비워요.','합치기 전의 친구예요. 남은 별에게 이 표시를 옮기지 않아요.'][mode]
 show(label(i)+' · '+status(i),'<div class="face">'+svg(species(i),'away')+'</div><p>'+reason+'</p><p>'+memory(i)+'</p><button id="remove">바로가기에서 빼기</button>')
 $('remove').onclick=()=>{if(data.pin===i)data.pin=null;if(data.recent===i)data.recent=null;save();refresh();$('sheet').close()}
 return
 }
 const pos=home(i)===z?shown.indexOf(i):-1
 data.recent=i;data.recall[home(i)]=i;data.visits++
 visit(home(i),i);seat=pos;save();draw()
}
function memory(i){return data.mem[i]?'함께 건넨 빛 '+data.mem[i]+'회':near(i)?'포드 곁에 있어요':'좋아하는 곳 · '+pub.personality(species(i).id).favorite.name}
function refresh(){
 document.querySelector('main').dataset.zone=z
 const shared=data.recent!=null&&data.recent===data.pin
 $('road').hidden=!data.wide
 $('quick').hidden=data.wide||data.pin==null
 $('quick').textContent=data.pin==null?'':'♥ '+label(data.pin)+(live(data.pin)?'':' · '+status(data.pin))
 $('recent').hidden=shared
 for(const [id,title,i] of [['recent','마지막 선택',data.recent],['favorite',shared?'♥ 다시 만날 별 · 마지막 선택':'♡ 다시 만날 별',data.pin]]){
 $(id).innerHTML=(i==null?'':svg(species(i),id))+'<span><small>'+title+'</small><b>'+(i==null?'아직 없어요':name(i)+(same&&i<2?' #'+(i+1):'')+' · '+where(i))+'</b></span>'
 }
 buttons.forEach((b,j)=>{b.textContent=skies[j]+' '+locals(j).length;b.setAttribute('aria-pressed',j===z)})
 $('pin').textContent=focus>=0&&data.pin===focus?'♥ 해제':'♡ 표시'
}
buttons.forEach((b,j)=>b.onclick=()=>visit(j))
$('recent').onclick=()=>data.recent==null?browse(false):choose(data.recent)
$('favorite').onclick=()=>data.pin==null?show('다시 만날 별','<p>좋아하는 별을 고른 뒤 ♡ 표시를 누르면 이 자리에 남아요.</p>'):choose(data.pin)
$('pin').onclick=()=>{
 const i=focus
 function set(v){data.pin=v;save();refresh();$('sheet').close();tell(v==null?'바로가기를 비웠어요.':label(v)+' · 다음에도 바로 만나요.');draw()}
 if(data.pin===i)return set(null)
 if(data.pin==null)return set(i)
 show('바로가기를 바꿀까요?','<p>'+label(data.pin)+' → '+label(i)+'</p><p>두 친구의 기록과 생활은 그대로예요.</p><button id="swap">바꾸기</button>')
 $('close').textContent='취소';$('swap').onclick=()=>set(i)
}
function layout(){w=$('field').clientWidth;h=$('field').clientHeight;last=''}
new ResizeObserver(()=>{layout();if(state)draw()}).observe($('field'))
function view(ids,k,pin,pos,required,limit=12){
 if(!ids.length)return []
 const start=(data.round-1)*(ids.length>12?2:1)+4*Math.floor(k/3)+Math.floor(4*Math.floor(k/3)/ids.length)
 const a=Array.from({length:Math.min(limit,ids.length)},(_,j)=>ids[(start+j)%ids.length])
 const keep=new Set([...required,pin])
 for(const i of keep)if(ids.includes(i)&&!a.includes(i)){
  const j=a.findLastIndex(x=>!keep.has(x));if(j>=0)a[j]=i
 }
 if(a.includes(pin)&&pos>=0){
  const j=a.indexOf(pin),dest=Math.min(a.length-1,pos);[a[j],a[dest]]=[a[dest],a[j]]
 }
 return a
}
function draw(){
 schedule()
 const e=turns[z],u=t-varied[slot]
 const active=!e.cancel&&!e.done&&e.ids.length?e.ids:[]
 const arriving=t<arrived?arrival.filter(i=>home(i)===z):[]
 const a=view(locals(z),slot,focus,seat,[...active,...arriving],data.all?n:12)
 if(focus>=0)seat=a.indexOf(focus)
 const id='sky'+z+'-'+a.join()+'-'+podZone()
 if(id!==last){
  mount(a);last=id
  $('pod')?.remove()
  if(podZone()===z){
   const p=document.createElement('div');p.id='pod';p.innerHTML=pub.furnitureArt(fid,3);$('field').append(p)
  }
 }
 const v=Math.min(1,u/10),wave=Math.sin(Math.PI*v)
 const from=nodes[a.indexOf(active[0])],to=nodes[a.indexOf(active[1])],s=$('spark')
 if(s)s.hidden=!from
 if(from){
  const q=to?(reduced ? .5 : wave**2):0
  s.style.left=(from.x+(to?to.x-from.x:0)*q)+'%'
  s.style.top=Math.max(1,from.y+(to?to.y-from.y:0)*q-8)+'%'
  s.textContent=to?'✦':e.kind==='nap'?'☾':'⋆'
 }
 const pod=$('pod')
 if(pod){
  const host=nodes.find(o=>near(o.i)&&active.includes(o.i))||nodes.find(o=>near(o.i))||nodes[0]
  const size=host?host.b.offsetWidth:Math.min(80,h*.26)
  pod.style.width=size*.78+'px'
  pod.style.left=(host?host.x+(host.x>50?-1:1)*size*.54*100/w:50)+'%'
  pod.style.top=(host?host.y+size*.20*100/h:50)+'%'
  pod.classList.toggle('warm',!!from&&e.kind==='pod')
 }
 nodes.forEach(({i,b,fx,base},j)=>{
  const on=active.includes(i),hand=personal&&focus===i
  b.classList.toggle('chosen',i===focus)
  b.classList.toggle('hand',!!hand)
  b.classList.toggle('busy',!!hand||on||arriving.includes(i))
  const roll=on&&e.kind==='pod'
  b.querySelector('.art').style.transform=reduced?'':hand?'translateY('+(-5*Math.sin(personal.at*Math.PI/3))+'px)':roll?'translateY('+(-4*wave)+'px) rotate('+(i===0?180*(1-Math.cos(Math.PI*Math.min(1,v*2))):-17*wave)+'deg)':on?'rotate('+(i%2?-8:8)*wave+'deg)':'translateY('+2*Math.sin(t+j)+'px)'
  const ms=hand?(personal.at-4.5)*1000:(u-(roll?5:8.5))*1000
  if(fx&&(on||hand)&&ms>=0&&ms<1450)fx.draw(sampleGiftFace(plans[i===2?1:0][i===1?'calm':'happy'],base,ms))
  else fx?.reset()
 })
 $('clock').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 $('fill').style.width=t/3+'%'
 $('zone').textContent='발견 '+(n-1)+'/50　·　화면 '+a.length+'마리　·　포드 '+skies[podZone()]
 $('log').textContent=focus<0?'만날 친구를 골라 주세요':label(focus)+' · '+memory(focus)
 $('read').textContent=personal?name(focus)+'에게 빛을 건네고 있어요.':t<until?tip:t>=300?'수첩에서 오늘 만난 별을 살펴보세요.':from?describe(e):!a.length?'아직 이곳에 사는 별이 없어요.':'잠시 고요한 하늘이에요.'
 for(const b of [...buttons,...['recent','favorite','return','cases','find','book','move','quick','stats','gold'].map($)])b.disabled=!!personal
 $('play').disabled=focus<0||!!personal||paused||t>294
 $('move').disabled=!!personal||(focus<0&&podZone()!==z)||t>=300
 $('pin').disabled=focus<0||!!personal
 $('pause').disabled=t>=300
}
function browse(book){
 show(book?'별 도감 · '+(n-1)+' / 50':'어느 친구가 보고 싶나요?', '<input aria-label="검색" placeholder="별명이나 종류로 찾기"><div id="list"></div>')
 const input=$('panel').querySelector('input')
 function item(i){
 const b=document.createElement('button');b.dataset.friend=i
 b.innerHTML=svg(species(i),'c'+i)+label(i)+'<small>'+where(i)+'</small><small>'+memory(i)+'</small>'
 b.onclick=()=>choose(i)
 return b
 }
 function filter(){
 const list=$('list');list.replaceChildren()
 if(book)catalogue.forEach((d,j)=>{
 const ids=state.dusts.map(x=>x.uid-1).filter(i=>species(i)===d)
 if(![d.name,...ids.map(name)].join(' ').includes(input.value.trim()))return
 const b=document.createElement('button');b.dataset.type=j
 b.innerHTML=(ids.length?svg(d,'type'+j):'<span style="font-size:30px">✧</span>')+(ids.length?d.name+' · '+ids.length:'미발견 '+(j+1))
 b.onclick=()=>{
 if(!ids.length)return clue(j)
 $('heading').textContent=d.name+' · '+ids.length+'마리';input.hidden=true;list.replaceChildren(...ids.map(item));list.scrollTop=0
 }
 list.append(b)
 })
 else state.dusts.forEach(d=>{const i=d.uid-1;if((label(i)+' '+species(i).name).includes(input.value.trim()))list.append(item(i))})
 if(!list.children.length)list.textContent='일치하는 친구가 없어요.'
 }
 input.oninput=filter;filter()
 if(book){
 const b=document.createElement('button');b.id='missing';b.textContent='미발견 단서 · '+(data.interest==null?n:data.interest+1)+'번'
 b.onclick=()=>clue(data.interest??n-1)
 input.after(b)
 }
}
$('find').onclick=()=>browse(false);$('book').onclick=()=>browse(true)
$('quick').onclick=()=>$('favorite').onclick()
$('move').onclick=()=>{
 const origin=z,withPod=podZone()===z
 const others=locals(z).filter(i=>i!==focus)
 show('별과 포드 옮기기','<label>도착할 하늘<select id="dest">'+skies.map((s,j)=>j===z?'':'<option value="'+j+'">'+s+' · '+locals(j).length+'마리</option>').join('')+'</select></label><label>옮길 대상<select id="what">'+(focus>=0?'<option value="star">'+label(focus)+'</option>':'')+(withPod?'<option value="prop">포드만</option>':'')+(withPod&&focus>=0?'<option value="both">'+label(focus)+' + 포드</option>':'')+'</select></label><label id="companion">같이 갈 친구<select id="buddy"><option value="-1">선택 안 함</option>'+others.map(i=>'<option value="'+i+'">'+label(i)+'</option>').join('')+'</select></label><p class="note" id="preview"></p><button class="primary" id="apply">옮기기</button>')
 $('close').textContent='취소'
 function preview(){
  const dst=+$('dest').value,v=$('what').value,prop=v!=='star',i=+$('buddy').value
  $('companion').hidden=v==='prop'
  const ids=v==='prop'?[]:i<0?[focus]:[focus,i]
  const keys=ids.map(j=>'star-'+(j+1)).concat(prop?[fid]:[])
  const next=structuredClone(state)
  if(!pub.transferZone(next,next.dusts,keys,dst))return
  const nextScene=pub.lifeScene(next)
  const nearNames=[0,1].filter(j=>nextScene.get(j+1)?.near).map(label)
  const left=locals(z).filter(j=>!ids.includes(j))
  $('preview').innerHTML=skies[z]+'에 남는 별 '+left.length+'마리 · '+skies[dst]+' '+(locals(dst).length+ids.length)+'마리<br>포드 곁의 움브라 · '+(nearNames.join(', ')||'없음')+'<br><small>이동하는 별과 가구의 놀이는 멈추고 기억과 골드는 남아요.</small>'
  $('apply').onclick=()=>{
   if(origin!==z||!pub.transferZone(state,state.dusts,keys,dst))return
   interrupt(ids,prop);inspect()
   if(ids.includes(data.recall[z]))data.recall[z]=left[0]??null
   if(ids.length){data.recent=focus;data.recall[dst]=focus}
   const e={kind:'move',ids,z:dst,prop};record(e)
   arrival=ids;arrived=t+3;save();visit(dst);tell(describe(e));draw()
  }
 }
 for(const id of ['dest','what','buddy'])$(id).onchange=preview
 preview()
}
$('gold').onclick=()=>{
 const d=star(focus),g=d?pub.goldProduction(state,d,now()).amount:0
 const total=state.dusts.reduce((s,a)=>s+pub.goldProduction(state,a,now()).amount,0)
 show('은하계의 골드','<p>보유 '+state.gold+' · 미수령 '+total+'</p><p class="note">달 착륙 포드 Lv.3 · 생산량 +9%<br>어느 하늘에 놓아도 효과가 같아요.</p>'+(d?'<button id="claim" '+(g?'':'disabled')+'>'+name(focus)+' 골드 '+g+' 받기</button>':''))
 if(d)$('claim').onclick=()=>{pub.collectGold(state,d.uid,now());save();$('gold').onclick()}
}
function clue(j){
 const d=catalogue[j]
 show('다음에 만날 별 · '+(j+1)+'번','<p class="note">'+d.hint+'</p><p>단서를 간직해도 발견 수는 그대로예요.</p><button class="primary" id="mark">'+(data.interest===j?'단서 내려놓기':'단서 간직하기')+'</button>')
 $('mark').onclick=()=>{data.interest=data.interest===j?null:j;save();$('sheet').close();tell(data.interest==null?'단서를 내려놓았어요.':'다음에 만날 별의 단서를 수첩에 담았어요.');draw()}
}
$('cases').onclick=()=>{
 show('체험 설정','<label>보유 수<select id="size"><option>20</option><option>50</option></select></label><label>시작 상황<select id="mode">'+labels.map((s,j)=>'<option value="'+j+'">'+s+'</option>').join('')+'</select></label><button id="apply">새로 시작 · 시안 기록 초기화</button><hr><p>아래 두 설정은 기록을 유지해요.</p><button id="wide">'+(data.wide?'♡만 상단에 표시':'최근 선택과 ♡ 카드 비교')+'</button><button id="all">'+(data.all?'최대 12마리 보기':'현재 하늘 전원 보기')+'</button>')
 $('size').value=n;$('mode').value=mode
 $('apply').onclick=()=>fresh(+$('size').value,+$('mode').value,data.wide)
 for(const id of ['wide','all'])$(id).onclick=()=>{data[id]=!data[id];save();$('sheet').close();refresh();layout();draw()}
}
$('stats').onclick=()=>{
 const entries=data.events.map(e=>'<p><small>'+e.round+'번째 밤 · '+e.time+'초 · '+skies[e.z]+'</small><br>'+describe(e)+'</p>')
 const lines=entries.slice(0,2).join('')+(entries.length>2?'<details><summary>지난 소식 '+(entries.length-2)+'개</summary>'+entries.slice(2).join('')+'</details>':'')
 show('우리의 수첩','<p>직접 선택 '+data.visits+'회 · 함께 건넨 빛 '+Object.values(data.mem).reduce((a,b)=>a+b,0)+'회</p><button id="hint">'+(data.interest==null?'미발견 별의 단서 보기':(data.interest+1)+'번 · 간직한 단서')+'</button><p class="note">포드 곁에 머문 기억 · '+(state.life.memories.map(i=>label(+i-1)).join(', ')||'아직 없어요')+'</p><h3>여러 하늘의 소식</h3>'+(lines||'<p>놀이를 마치면 여기에 남아요.</p>'))
 $('hint').onclick=()=>clue(data.interest??n-1)
}
$('play').onclick=()=>{interrupt([focus]);personal={at:0,i:focus};draw()}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'계속':'멈춤'}
$('return').onclick=()=>{save();load()}
function advance(dt){
 t=Math.min(300,t+dt)
 if(personal&&(personal.at+=dt)>=6-1e-6){
  data.mem[focus]=(data.mem[focus]||0)+1;data.recent=focus;data.recall[z]=focus
  record({kind:'hand',ids:[focus],z});personal=null;refresh();save();tell('작은 빛을 함께 나눴어요.')
 }
 draw()
}
addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()})
let stamp=performance.now()
function tick(st){
 const dt=Math.max(0,Math.min(.25,(st-stamp)/1000));stamp=st
 if(!paused&&!document.hidden&&!$('sheet').open&&t<300)advance(dt)
 requestAnimationFrame(tick)
}
load();requestAnimationFrame(tick)
