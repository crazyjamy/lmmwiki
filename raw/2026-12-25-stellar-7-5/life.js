const skies=['첫빛','물안개'],key75='stellar75.visit.v1',labels=['평소','같은 별명','달이 이사','달이 보관 중','달이 모험 중','달이 귀환 대기','달이 합치기 후']
let n=50,same=false,mode=0,focus=-1,seat=-1,z=0,t=0,personal=null,paused=false,last='',shown=[],nodes=[],w,h,state,data,persist=true,tip='',until=0
const star=i=>state.dusts.find(d=>d.uid===i+1)
const status=i=>!star(i)?'지난 기록':star(i).stored?'보관 중':pub.isAway(state,i+1)?mode===5?'귀환 대기':'모험 중':'생활 중'
const home=i=>pub.starZone(star(i))
const live=i=>status(i)==='생활 중'
const where=i=>live(i)?skies[home(i)]:status(i)
const label=i=>name(i)+' #'+(i+1)
const locals=zone=>state.dusts.filter(d=>live(d.uid-1)&&pub.starZone(d)===zone).map(d=>d.uid-1)
function save(){
 try{localStorage.setItem(key75,JSON.stringify(data));persist=true}catch{persist=false}
 $('foot').textContent=persist?'7-5 · 이 브라우저에 시안 기록만 저장해요':'7-5 · 이 탭 안에서만 이어져요'
}
function fresh(N=50,m=0){
 data={n:N,mode:m,recent:0,pin:1,recall:[0,1],mem:{},visits:0}
 restart()
}
function restart(){
 n=data.n;mode=data.mode;same=mode===1
 t=0;tip='';until=0;paused=false;personal=null;last='';focus=-1;seat=-1;z=0
 state={roomLevel:25,dusts:Array.from({length:n},(_,i)=>({uid:i+1,id:species(i).id,zone:i===1&&mode===2?0:i%2,stored:i===1&&mode===3})).filter(d=>mode!==6||d.uid!==2),adventures:mode===4?[{uid:2}]:[],starTrips:mode===5?{trip:{uid:2,end:0}}:{}}
 $('sheet').close();$('pause').textContent='잠시 멈춤'
 layout()
 const target=data.recent
 if(target!=null&&live(target))visit(home(target),target)
 else {visit(0,-1);if(target!=null)tell(label(target)+' · '+where(target))}
 save();refresh();draw()
}
function load(){
 if(!persist&&data){restart();return}
 try{
 const d=JSON.parse(localStorage.getItem(key75))
 if(d&&[20,50].includes(d.n)&&Number.isInteger(d.mode)&&labels[d.mode]&&Array.isArray(d.recall)&&d.mem&&[d.recent,d.pin,...d.recall].every(i=>i===null||Number.isInteger(i)&&i>=0&&i<d.n)){data=d;restart();return}
 }catch{}
 fresh()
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
function memory(i){return data.mem[i]?'함께 건넨 빛 '+data.mem[i]+'회':i===0?'포드 쪽으로 데굴 굴러요':i===1?'포드에 조용히 기대요':pub.personality(species(i).id).favorite.name+' 곁을 좋아해요'}
function refresh(){
 document.querySelector('main').dataset.zone=z
 const shared=data.recent!=null&&data.recent===data.pin
 $('recent').hidden=shared
 for(const [id,title,i] of [['recent','마지막 선택',data.recent],['favorite',shared?'♥ 다시 만날 별 · 마지막 선택':'♡ 다시 만날 별',data.pin]]){
 $(id).innerHTML=(i==null?'':svg(species(i),id))+'<span><small>'+title+'</small><b>'+(i==null?'아직 없어요':name(i)+(same&&i<2?' #'+(i+1):'')+' · '+where(i))+'</b></span>'
 }
 buttons.forEach((b,j)=>{b.textContent=skies[j]+' '+locals(j).length;b.setAttribute('aria-pressed',j===z)})
 $('pin').textContent=focus>=0&&data.pin===focus?'♥ 해제':'♡ 기억하기'
}
buttons.forEach((b,j)=>b.onclick=()=>visit(j))
$('recent').onclick=()=>data.recent==null?browse(false):choose(data.recent)
$('favorite').onclick=()=>data.pin==null?show('다시 만날 별','<p>좋아하는 별을 고른 뒤 ♡ 기억하기를 누르면 이 자리에 남아요.</p>'):choose(data.pin)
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
function frame(ids,k,pin,pos){
 const start=4*Math.floor(k/3)+Math.floor(4*Math.floor(k/3)/ids.length)
 const a=Array.from({length:Math.min(12,ids.length)},(_,j)=>ids[(start+j)%ids.length])
 const actors=k%3?[a[k%3+1]]:a.slice(0,2)
 if(ids.includes(pin)){
 const old=a.indexOf(pin),dest=pos>=0&&pos<a.length?pos:old>=0?old:a.length-1
 if(old>=0)[a[old],a[dest]]=[a[dest],a[old]]
 else {a[a.length-1]=a[dest];a[dest]=pin}
 }
 return {a,actors}
}
function draw(){
 const k=varied.findLastIndex(v=>v<=t),u=t-varied[k]
 const {a,actors}=frame(locals(z),k,focus,seat)
 if(focus>=0&&seat<0)seat=a.indexOf(focus)
 if(a.join()!==last){mount(a);last=a.join()}
 const active=u<10?actors:[],v=Math.min(1,u/10),wave=Math.sin(Math.PI*v)
 const from=nodes[a.indexOf(actors[0])],to=nodes[a.indexOf(actors[1])],s=$('spark')
 s.hidden=!active.length
 const q=to?(reduced ? .5 : wave**2):0
 s.style.left=(from.x+(to?to.x-from.x:0)*q)+'%'
 s.style.top=Math.max(1,from.y+(to?to.y-from.y:0)*q-8)+'%'
 s.textContent=to?'✦':k%3===1?'☾':'⋆'
 nodes.forEach(({i,b,fx,base},j)=>{
  const on=active.includes(i),hand=personal&&focus===i
  b.classList.toggle('chosen',i===focus)
  b.classList.toggle('hand',!!hand)
  b.classList.toggle('busy',!!hand||on)
  b.querySelector('.art').style.transform=reduced?'':hand?'translateY('+(-5*Math.sin(personal.at*Math.PI/3))+'px)':on?'rotate('+(i%2?-8:8)*wave+'deg)':'translateY('+2*Math.sin(t+j)+'px)'
  const ms=hand?(personal.at-4.5)*1000:(u-8.5)*1000
  if(fx&&(on||hand)&&ms>=0&&ms<1450)fx.draw(sampleGiftFace(plans[i===2?1:0][i===1?'calm':'happy'],base,ms))
  else fx?.reset()
 })
 $('clock').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 $('fill').style.width=t/3+'%'
 $('zone').textContent=labels[mode]+'　·　'+(n-1)+'종 발견　·　화면 '+a.length+'마리'
 $('log').textContent=focus<0?'만날 친구를 골라 주세요':label(focus)+' · '+memory(focus)
 $('read').textContent=personal?name(focus)+'에게 빛을 건네고 있어요.':t<until?tip:t>=300?'수첩에서 오늘 만난 별을 살펴보세요.':!active.length?'잠시 고요한 하늘이에요.':to?actors.map(name).join(' ↔ ')+'　빛을 주고받아요.':name(actors[0])+(k%3===1?' · 달빛 아래 쉬어요.':' · 먼 별을 올려다봐요.')
 for(const b of [...buttons,...['recent','favorite','return','cases','find','book'].map($)])b.disabled=!!personal
 $('play').disabled=focus<0||!!personal||paused||t>294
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
 if(!ids.length)return show('다음에 만날 별','<p>'+d.hint+'</p>')
 $('heading').textContent=d.name+' · '+ids.length+'마리';input.hidden=true;list.replaceChildren(...ids.map(item));list.scrollTop=0
 }
 list.append(b)
 })
 else state.dusts.forEach(d=>{const i=d.uid-1;if((label(i)+' '+species(i).name).includes(input.value.trim()))list.append(item(i))})
 if(!list.children.length)list.textContent='일치하는 친구가 없어요.'
 }
 input.oninput=filter;filter()
}
$('find').onclick=()=>browse(false);$('book').onclick=()=>browse(true)
$('cases').onclick=()=>{
 show('다시 만나는 상황','<p>보유 규모와 달이의 상태를 바꿔 보세요. 적용하면 시안 기록만 초기화해요.</p><select id="size" aria-label="보유 규모"><option>20</option><option>50</option></select><select id="mode" aria-label="상황">'+labels.map((s,j)=>'<option value="'+j+'">'+s+'</option>').join('')+'</select><p>처음에는 밤이를 마지막에 보고 달이를 ♡로 표시한 예시예요. 합치기 후에는 한 마리가 줄어요.</p><button id="apply">새 예시 시작</button>')
 $('size').value=n;$('mode').value=mode
 $('apply').onclick=()=>fresh(+$('size').value,+$('mode').value)
}
$('stats').onclick=()=>{
 show('만남 수첩','<p>직접 고른 횟수 '+data.visits+'회</p><p class="note">'+(Object.entries(data.mem).map(([i,v])=>label(+i)+' · 빛 '+v+'회').join('<br>')||'아직 함께 건넨 빛이 없어요.')+'</p><p>마지막으로 고른 친구는 다음 접속 때 먼저 보여요. ♡ 표시는 다른 별과 놀아도 남아요.</p><p>위치와 기억 문구는 실험용 예시예요. 상황 바꾸기에서 처음부터 시작할 수 있어요.</p>')
}
$('play').onclick=()=>{personal={at:0};draw()}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'계속 보기':'잠시 멈춤'}
$('return').onclick=load
let stamp=performance.now()
function tick(now){
 const dt=Math.max(0,Math.min(.2,(now-stamp)/1000));stamp=now
 if(!paused&&!document.hidden&&!$('sheet').open&&t<300){
 t=Math.min(300,t+dt)
 if(personal&&(personal.at+=dt)>=6-1e-6){data.mem[focus]=(data.mem[focus]||0)+1;data.recent=focus;data.recall[z]=focus;personal=null;refresh();save();tell('작은 빛을 함께 나눴어요.')}
 draw()
 }
 requestAnimationFrame(tick)
}
load();requestAnimationFrame(tick)
